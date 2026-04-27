import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { intentText } = await req.json();
    
    const SUPABASE_URL = "https://ourefmnnobeglewkcnpq.supabase.co";
    const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im91cmVmbW5ub2JlZ2xld2tjbnBxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM2OTgxNTIsImV4cCI6MjA4OTI3NDE1Mn0.b2dTqaj1WQ7j44hMEdIR8qMinO_tdjybWOrQUDwQncI"; // 🔥 put your anon key here

    const timestampId = `ID-${Date.now()}`;

    const response = await fetch(`${SUPABASE_URL}/rest/v1/project`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'return=representation'
      },
      body: JSON.stringify([
        {
          id: timestampId,
          userId: 'clze5v8n0000008l2bj4p7x6z',
          title: intentText || "New Armada Concept",
          updatedAt: new Date().toISOString(), // 🔥 FIXED
        }
      ]),
    });

    const data = await response.json();
    console.log("SUPABASE RESPONSE:", data);

    if (!response.ok) {
      throw new Error(JSON.stringify(data));
    }

    return NextResponse.json({ status: 'SUCCESS', data });

  } catch (error: any) {
    return NextResponse.json(
      { status: 'ERROR', message: error.message },
      { status: 500 }
    );
  }
}