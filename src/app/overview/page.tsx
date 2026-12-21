"use client";

import { Button, Card } from "@heroui/react";
import { useState } from "react";
import MealCard from "./components/MealCard";

export default function Page() {
  const [meals, setMeals] = useState<string[]>([
    "Breakfast",
    "Lunch",
    "Dinner",
    "Cheeky Snack",
  ]);

  const handleDeleteMeal = (m: string) => {
    setMeals(meals.filter((meal) => meal !== m));
  };

  const mealCards = meals.map((m) => (
    <MealCard key={m} handleDelete={handleDeleteMeal} name={m} />
  ));

  return (
    <div className="flex flex-row">
      <Card className="w-1/3 h-screen" variant="secondary">
        s
      </Card>
      <div className="w-2/3 h-screen p-10 overflow-y-auto">
        {mealCards}
        <Button
          onClick={() =>
            setMeals([...meals, "Meal #" + String(meals.length + 1)])
          }
        >
          ADD
        </Button>
      </div>
    </div>
  );
}
