import { NextResponse } from "next/server";
import db from "@prisma/client";

export async function GET() {
  const recipes = await db.recipe.findMany({
    orderBy: { id: "desc" },
  });

  return NextResponse.json(recipes);
}

export async function POST(req: Request) {
  const { title, body } = await req.json();

  const newRecipe = await db.recipe.create({
    data: { title, body },
  });

  return NextResponse.json(newRecipe);
}
