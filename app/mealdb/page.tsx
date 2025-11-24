"use client";

import { useEffect, useState } from "react";
import type { Meal } from "@/types/meal";

export default function MealDBPage() {
  const [meals, setMeals] = useState<Meal[]>([]);

  useEffect(() => {
    async function load() {
      const res = await fetch(
        "https://www.themealdb.com/api/json/v1/1/search.php?s="
      );

      const json: { meals: Meal[] | null } = await res.json();
      setMeals(json.meals ?? []);
    }
    load();
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h1>External Recipes (TheMealDB)</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "20px",
        }}
      >
        {meals.map((meal) => (
          <div
            key={meal.idMeal}
            style={{ border: "1px solid #ddd", padding: "10px" }}
          >
            <img src={meal.strMealThumb} width={200} />

            <h3>{meal.strMeal}</h3>
            <p>{meal.strArea}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
