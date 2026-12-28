import { supabase } from "../lib/supabase";
import { Meal } from "../types/database";

export const mealService = {
    async saveMeal(meal:Meal) {
        const {data, error} = await supabase
        .from("meals")
        .insert(meal);
    },
    async deleteMealById(id:string, date:string) {
        const error = await supabase
        .from("meals")
        .delete()
        .eq("date", date)
        .eq("id", id);
    },
    async getMealsByDate(date:string):Promise<Meal[]>{
        const {data, error} = await supabase
        .from("meals")
        .select()
        .eq("date", date);

        return data ?? [];
    }
}