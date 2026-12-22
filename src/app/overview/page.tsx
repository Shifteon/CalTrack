"use client";

import { Button, Card, Dropdown, Input } from "@heroui/react";
import { useState } from "react";
import MealCard from "./components/MealCard";

interface Meal {
  id: string;
  name: string;
}

export default function Page() {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [addPopup, setAddPopup] = useState<boolean>(false);
  const [mealName, setMealName] = useState<string>("");

  const checkForDuplicates = (s: string) => {
    let found: boolean = false;
    for (let i = 0; i < meals.length; i++) {
      if (meals[i].name == s) {
        found = true;
        return true;
      }
    }

    return false;
  };

  const handleDeleteMeal = (id: string) => {
    setMeals(meals.filter((meal) => meal.id !== id));
  };

  const handleRenameMeal = (id: string, name: string) => {
    setMeals((prev) => prev.map((v) => (v.id == id ? { id, name } : v)));
  };

  const mealCards = meals.map((value) => (
    <MealCard
      key={value.id}
      handleDelete={handleDeleteMeal}
      meal={value}
      setName={handleRenameMeal}
    />
  ));

  return (
    <div className="flex flex-row">
      <Card className="w-1/3 h-screen" variant="secondary">
        day overview
      </Card>
      <div className="w-2/3 h-screen p-10 overflow-y-auto">
        {mealCards}
        <Dropdown
          isOpen={addPopup}
          onOpenChange={(opened) => {
            if (opened) {
              setMealName("");
            }
          }}
        >
          <Button onClick={() => setAddPopup(true)} variant="outline">
            +
          </Button>
          <Dropdown.Popover className="flex flex-col justify-between w-30 h-30 p-3">
            <Input
              autoFocus
              value={mealName}
              onChange={(e) => setMealName(e.target.value)}
            ></Input>
            <div className="flex flex-row justify-between">
              <Button onClick={() => setAddPopup(false)} variant="danger-soft">
                x
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  if (!checkForDuplicates(mealName)) {
                    const newMeal: Meal = {
                      id: crypto.randomUUID(),
                      name: mealName,
                    };
                    setMeals([...meals, newMeal]);
                    setAddPopup(false);
                  }
                }}
              >
                +
              </Button>
            </div>
          </Dropdown.Popover>
        </Dropdown>
      </div>
    </div>
  );
}
