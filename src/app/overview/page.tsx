"use client";

import { Button, Card, Dropdown, Input } from "@heroui/react";
import { useEffect, useState } from "react";
import MealCard from "./components/MealCard";
import { Meal } from "../types/database";
import { mealService } from "../services/mealService";

export default function Page() {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [addPopup, setAddPopup] = useState<boolean>(false);
  const [mealName, setMealName] = useState<string>("");
  const [pickedDate, setPickedDate] = useState<Date|null>(null);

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

  const handleDeleteMeal = async(id: string) => {
    setMeals(meals.filter((meal) => meal.id !== id));
    if(!pickedDate) return;
    mealService.deleteMealById(id, pickedDate.toLocaleDateString("en-US"));
  };

  const handleRenameMeal = (id: string, name: string) => {
    setMeals((prev) => prev.map((v) => (v.id === id ? { ...v, name:name } : v)));
  };

  const saveMeals = async() => {
    for(let i = 0; i < meals.length; i++){
      mealService.saveMeal(meals[i]);
    }
  };

  const getMeals = async() => {
      if(!pickedDate) return;
      const data = await mealService.getMealsByDate(pickedDate.toLocaleDateString("en-US"));
      setMeals(data);
  }

  const mealCards = meals.map((value) => (
    <MealCard
      key={value.id}
      handleDelete={handleDeleteMeal}
      meal={value}
      setName={handleRenameMeal}
    />
  ));

  useEffect(()=>{
    setPickedDate(new Date());
  }, []);

  useEffect(()=>{
    getMeals();
  }, [pickedDate])

  return (
    <div className="flex flex-row">
      <Card className="w-1/3 h-screen" variant="secondary">
        {pickedDate?.toLocaleDateString('en-US')}
        <div className="flex flex-row">
          <Button onClick={()=>setPickedDate(prev => {
            if(!prev) return prev;
            const next = new Date(prev);
            next.setDate(next.getDate() - 1);
            return next;
          })}>
            prev
          </Button>
            <Button onClick={()=> {
              setPickedDate(prev => {
              if(!prev) return prev;
              const next = new Date(prev);
              next.setDate(next.getDate() + 1);
              return next;
              }
              );
            }
          }>
            next
          </Button>
        </div>
        <Button onPress={saveMeals}>
          save
        </Button>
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
                      date: pickedDate ? pickedDate.toLocaleDateString('en-US') : new Date().toLocaleDateString('en-US'),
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
