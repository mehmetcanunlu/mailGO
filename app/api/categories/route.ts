import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongoose";
import { Category } from "@/models/Category";
import { z, ZodError } from "zod";

const CreateDTO = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
});

export async function GET() {
  await dbConnect();
  const items = await Category.find().sort({ createdAt: -1 }).lean();
  return NextResponse.json({ ok: true, data: items });
}

export async function POST(req: Request) {
  try {
    await dbConnect();
    const body = await req.json();
    const { name, description } = CreateDTO.parse(body);

    const doc = await Category.create({
      name: name.trim(),
      description: description ?? "",
    });
    return NextResponse.json({ ok: true, data: doc }, { status: 201 });
  } catch (e) {
    let errorMessage = "Bilinmeyen bir hata oluştu.";

    if (e instanceof ZodError) {
      errorMessage = e.issues[0]?.message ?? "Veri doğrulama hatası.";
    } else if (e instanceof Error) {
      errorMessage = e.message;
    } else {
      errorMessage = String(e);
    }

    return NextResponse.json(
      { ok: false, error: errorMessage },
      { status: 400 }
    );
  }
}
