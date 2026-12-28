import { Meal } from "@/app/types/database";
import { Card, Dropdown, Button, Label } from "@heroui/react";
import { useRef, useState } from "react";

export default function MealCard({
  meal,
  setName,
  handleDelete,
}: {
  meal: Meal;
  handleDelete: (id: string) => void;
  setName: (id: string, name: string) => void;
}) {
  const [editMode, setEditMode] = useState<boolean>(false);
  const nameInput = useRef<HTMLInputElement>(null);
  const [tempName, setTempName] = useState<string>("");

  const handleRename = () => {
    requestAnimationFrame(() => {
      nameInput.current?.focus();
    });
    setEditMode(true);
    setTempName(meal.name);
  };

  const updateMeals = () => {
    
  };

  return (
    <Card className="my-5">
      <div className="flex w-full justify-between">
        <input
          value={meal.name}
          onChange={(e) => setName(meal.id, e.target.value)}
          className={!editMode ? "pointer-events-none" : ""}
          ref={nameInput}
        />
        {editMode ? (
          <div>
            <Button onClick={() => setEditMode(false)}>Save</Button>
            <Button
              variant="danger-soft"
              onClick={() => {
                setEditMode(false);
                setName(meal.id, tempName);
              }}
            >
              x
            </Button>
          </div>
        ) : (
          <Dropdown>
            <Button variant="ghost">|||</Button>
            <Dropdown.Popover>
              <Dropdown.Menu>
                <Dropdown.Item onClick={handleRename}>
                  <Label>Rename</Label>
                </Dropdown.Item>
                <Dropdown.Item
                  variant="danger"
                  onClick={() => handleDelete(meal.id)}
                >
                  <Label>Delete</Label>
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown.Popover>
          </Dropdown>
        )}
      </div>
    </Card>
  );
}
