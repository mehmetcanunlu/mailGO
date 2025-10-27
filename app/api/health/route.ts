import { dbConnect } from "@/lib/mongoose";
import { NextResponse } from "next/server";

export async function GET() {
  await dbConnect();
  return NextResponse.json({ ok: true, ts: Date.now() });
}
