import { pgTable, date, uuid, varchar } from "drizzle-orm/pg-core";

export const mealTable = pgTable("meals", {
  id: uuid().primaryKey(),
  name: varchar({ length: 100 }).notNull(),
  date: date().defaultNow().notNull(),
});
