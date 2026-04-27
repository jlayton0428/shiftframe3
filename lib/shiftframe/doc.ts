export type Tool = "brush" | "erase";



export type Point = { x: number; y: number };



export type Stroke = {

  id: string;

  layerId: string;

  tool: Tool;

  size: number; // px

  opacity: number; // 0..1

  points: Point[];

  createdAt: number;

};



export type ImageLayer = {

  id: string;

  type: "image";

  name: string;

  visible: boolean;

  dataUrl?: string; // base64

  width?: number;

  height?: number;

};



export type MaskLayer = {

  id: string;

  type: "mask";

  name: string;

  visible: boolean;

  strokes: Stroke[];

};



export type Layer = ImageLayer | MaskLayer;



export type Adjustments = {

  brightness: number; // 0..200, default 100

  contrast: number; // 0..200

  saturation: number; // 0..200

};



export type Op = {

  id: string;

  type: string;

  at: number;

  payload?: any;

};



export type ShiftFrameDoc = {

  docId: string;

  activeLayerId: string;

  layers: Layer[];

  adjustments: Adjustments;

  ops: Op[];



  // ✅ lineage checkpoints

  versions: VersionNode[];

  activeVersionId: string | null;

};



export type VersionNode = {

  versionId: string;

  parentVersionId: string | null;

  label: string;

  createdAt: number;

  opIndex: number;

  snapshot: ShiftFrameDoc; // stored snapshot (versions removed to avoid recursion)

};



export type EditorState = {

  doc: ShiftFrameDoc;

  history: {

    past: ShiftFrameDoc[];

    future: ShiftFrameDoc[];

  };

  ui: {

    tool: Tool;

    brushSize: number;

    maskOpacity: number; // 0..1

  };

};



export function uid(prefix = "id") {

  return `${prefix}_${Math.random().toString(16).slice(2)}_${Date.now()}`;

}



export function cloneDoc<T>(x: T): T {

  return JSON.parse(JSON.stringify(x));

}



/**

 * Snapshot doc for version nodes without embedding versions inside versions

 * (prevents infinite recursion + huge files).

 */

function makeSnapshot(doc: ShiftFrameDoc): ShiftFrameDoc {

  const snap = cloneDoc(doc);

  snap.versions = [];

  snap.activeVersionId = null;

  return snap;

}



export function createInitialState(): EditorState {

  const imageLayerId = uid("layer_img");

  const maskLayerId = uid("layer_mask");



  const doc: ShiftFrameDoc = {

    docId: uid("doc"),

    activeLayerId: maskLayerId,

    layers: [

      { id: imageLayerId, type: "image", name: "Image", visible: true },

      { id: maskLayerId, type: "mask", name: "Mask", visible: true, strokes: [] },

    ],

    adjustments: { brightness: 100, contrast: 100, saturation: 100 },

    ops: [],



    versions: [],

    activeVersionId: null,

  };



  return {

    doc,

    history: { past: [], future: [] },

    ui: { tool: "brush", brushSize: 24, maskOpacity: 0.35 },

  };

}



export type Command =

  | { type: "UPLOAD_IMAGE"; dataUrl: string; width: number; height: number }

  | { type: "PAINT_MASK_STROKE"; stroke: Omit<Stroke, "createdAt"> }

  | { type: "CLEAR_MASK" }

  | { type: "SET_TOOL"; tool: Tool }

  | { type: "SET_BRUSH_SIZE"; size: number }

  | { type: "SET_MASK_OPACITY"; opacity: number }

  | { type: "SET_ADJUSTMENTS"; patch: Partial<Adjustments> }

  | { type: "LOAD_DOC"; doc: ShiftFrameDoc }

  | { type: "CREATE_VERSION"; label?: string }

  | { type: "RESTORE_VERSION"; versionId: string }

  | { type: "UNDO" }

  | { type: "REDO" };



function pushHistory(state: EditorState): EditorState {

  return {

    ...state,

    history: {

      past: [...state.history.past, cloneDoc(state.doc)],

      future: [], // new action clears redo

    },

  };

}



function appendOp(doc: ShiftFrameDoc, type: string, payload?: any): ShiftFrameDoc {

  return {

    ...doc,

    ops: [...doc.ops, { id: uid("op"), type, at: Date.now(), payload }],

  };

}



export function reducer(state: EditorState, cmd: Command): EditorState {

  switch (cmd.type) {

    case "SET_TOOL":

      return { ...state, ui: { ...state.ui, tool: cmd.tool } };



    case "SET_BRUSH_SIZE":

      return { ...state, ui: { ...state.ui, brushSize: cmd.size } };



    case "SET_MASK_OPACITY":

      return { ...state, ui: { ...state.ui, maskOpacity: cmd.opacity } };



    case "SET_ADJUSTMENTS": {

      const next = pushHistory(state);

      const nextDoc: ShiftFrameDoc = {

        ...next.doc,

        adjustments: { ...next.doc.adjustments, ...cmd.patch },

      };

      return { ...next, doc: appendOp(nextDoc, "SET_ADJUSTMENTS", cmd.patch) };

    }



    case "UPLOAD_IMAGE": {

      const next = pushHistory(state);

      const layers = next.doc.layers.map((l) =>

        l.type === "image"

          ? { ...l, dataUrl: cmd.dataUrl, width: cmd.width, height: cmd.height }

          : l

      );

      const nextDoc: ShiftFrameDoc = { ...next.doc, layers };

      return { ...next, doc: appendOp(nextDoc, "UPLOAD_IMAGE") };

    }



    case "PAINT_MASK_STROKE": {

      const next = pushHistory(state);

      const createdAt = Date.now();

      const stroke: Stroke = { ...cmd.stroke, createdAt };



      const layers = next.doc.layers.map((l) =>

        l.type === "mask" ? { ...l, strokes: [...l.strokes, stroke] } : l

      );



      const nextDoc: ShiftFrameDoc = { ...next.doc, layers };

      return {

        ...next,

        doc: appendOp(nextDoc, "PAINT_MASK_STROKE", { strokeId: stroke.id, points: stroke.points.length }),

      };

    }



    case "CLEAR_MASK": {

      const next = pushHistory(state);

      const layers = next.doc.layers.map((l) =>

        l.type === "mask" ? { ...l, strokes: [] } : l

      );

      const nextDoc: ShiftFrameDoc = { ...next.doc, layers };

      return { ...next, doc: appendOp(nextDoc, "CLEAR_MASK") };

    }



    case "LOAD_DOC": {

      // Load replaces document, clears undo/redo (clean slate)

      return {

        ...state,

        doc: cmd.doc,

        history: { past: [], future: [] },

      };

    }



    // ✅ Create a checkpoint (lineage node)

    case "CREATE_VERSION": {

      const label = (cmd.label || "").trim() || "Checkpoint";

      const versionId = uid("ver");



      const node: VersionNode = {

        versionId,

        parentVersionId: state.doc.activeVersionId ?? null,

        label,

        createdAt: Date.now(),

        opIndex: state.doc.ops.length,

        snapshot: makeSnapshot(state.doc),

      };



      const nextDoc: ShiftFrameDoc = {

        ...state.doc,

        versions: [...state.doc.versions, node],

        activeVersionId: versionId,

      };



      return {

        ...state,

        doc: appendOp(nextDoc, "CREATE_VERSION", { versionId, label }),

        history: { past: [], future: [] },

      };

    }



    // ✅ Restore from a checkpoint

    case "RESTORE_VERSION": {

      const found = state.doc.versions.find((v) => v.versionId === cmd.versionId);

      if (!found) return state;



      const restored = cloneDoc(found.snapshot);

      restored.versions = state.doc.versions; // keep lineage list

      restored.activeVersionId = found.versionId;



      return {

        ...state,

        doc: appendOp(restored, "RESTORE_VERSION", { versionId: found.versionId }),

        history: { past: [], future: [] },

      };

    }



    case "UNDO": {

      if (state.history.past.length === 0) return state;

      const prev = state.history.past[state.history.past.length - 1];

      return {

        ...state,

        doc: prev,

        history: {

          past: state.history.past.slice(0, -1),

          future: [cloneDoc(state.doc), ...state.history.future],

        },

      };

    }



    case "REDO": {

      if (state.history.future.length === 0) return state;

      const nextDoc = state.history.future[0];

      return {

        ...state,

        doc: nextDoc,

        history: {

          past: [...state.history.past, cloneDoc(state.doc)],

          future: state.history.future.slice(1),

        },

      };

    }



    default:

      return state;

  }

}