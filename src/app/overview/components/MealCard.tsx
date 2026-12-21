import { Card, Dropdown, Button, Label } from "@heroui/react";

export default function MealCard({
  name,
  handleDelete,
}: {
  name: string;
  handleDelete: (name: string) => void;
}) {
  return (
    <Card key={name} className="my-5">
      <div className="flex w-full justify-between">
        {name}
        <Dropdown>
          <Button>|||</Button>
          <Dropdown.Popover>
            <Dropdown.Menu>
              <Dropdown.Item>
                <Label>Rename</Label>
              </Dropdown.Item>
              <Dropdown.Item
                variant="danger"
                onClick={() => handleDelete(name)}
              >
                <Label>Delete</Label>
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown.Popover>
        </Dropdown>
      </div>
    </Card>
  );
}
