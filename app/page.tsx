"use client";

import { useState, useEffect, FormEvent } from "react";
import type { Recipe } from "@/types/recipe";

export default function Home() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [title, setTitle] = useState<string>("");
  const [body, setBody] = useState<string>("");
  const [editing, setEditing] = useState<number | null>(null);

  async function fetchRecipes() {
    const res = await fetch("/api/recipes");
    const data: Recipe[] = await res.json();
    setRecipes(data);
  }

  useEffect(() => {
    fetchRecipes();
  }, []);

  async function addRecipe(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    await fetch("/api/recipes", {
      method: "POST",
      body: JSON.stringify({ title, body }),
    });

    setTitle("");
    setBody("");
    fetchRecipes();
  }

  async function updateRecipe(id: number) {
    await fetch(`/api/recipes/${id}`, {
      method: "PUT",
      body: JSON.stringify({ title, body }),
    });

    setEditing(null);
    setTitle("");
    setBody("");
    fetchRecipes();
  }

  async function deleteRecipe(id: number) {
    await fetch(`/api/recipes/${id}`, {
      method: "DELETE",
    });

    fetchRecipes();
  }

  return (
    <div style={{ padding: "40px", display: "flex", gap: "40px" }}>
      <form
        onSubmit={(e) =>
          editing ? (e.preventDefault(), updateRecipe(editing)) : addRecipe(e)
        }
      >
        <h2>{editing ? "Edit Recipe" : "Add Recipe"}</h2>

        <input
          placeholder="Recipe title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Recipe description"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
        />

        <button type="submit">
          {editing ? "Save Changes" : "Add Recipe"}
        </button>
      </form>

      {/* LIST */}
      <div>
        <h2>All Recipes</h2>

        {recipes.map((r) => (
          <div
            key={r.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <h3>{r.title}</h3>
            <p>{r.body}</p>

            <button
              onClick={() => {
                setEditing(r.id);
                setTitle(r.title);
                setBody(r.body);
              }}
            >
              Edit
            </button>

            <button onClick={() => deleteRecipe(r.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
