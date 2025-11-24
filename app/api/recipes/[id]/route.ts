import { NextResponse } from "next/server";
import db from "@prisma/client";

interface Params {
  params: { id: string };
}

export async function GET(_: Request, { params }: Params) {
  const recipe = await db.recipe.findUnique({
    where: { id: Number(params.id) },
  });

  return NextResponse.json(recipe);
}

export async function PUT(req: Request, { params }: Params) {
  const { title, body } = await req.json();

  const updated = await db.recipe.update({
    where: { id: Number(params.id) },
    data: { title, body },
  });

  return NextResponse.json(updated);
}

export async function DELETE(_: Request, { params }: Params) {
  await db.recipe.delete({
    where: { id: Number(params.id) },
  });

  return NextResponse.json({ deleted: true });
}
