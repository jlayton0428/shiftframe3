# ShiftFrame Agent Instructions

## Project Identity

ShiftFrame is a creator-first AI platform.

Current Beta Flow:
Landing → Dossier → Reveal → Terminal → Editor

## Core Rules

- DO NOT rebuild from scratch
- DO NOT delete working features
- PRESERVE UI and flow unless told otherwise
- Prefer full-file updates over fragments
- Ask before removing anything

## Architecture

- page.tsx controls routing
- VanguardDossier → intake
- VanguardCore → badge reveal
- VanguardTerminal → main hub
- EditorPage → creation environment

## UI Rules

- Dark tactical UI
- Accent-based design
- No default ugly buttons
- Keep it clean + sharp

## Testing Flow

- Dossier works
- Reveal shows
- Terminal loads
- Editor opens
- Editor returns to terminal
- Exit returns to landing

## Code Rules

- JS files = NO TypeScript types
- TS files = types allowed
- Keep changes scoped