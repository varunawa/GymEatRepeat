import { create } from "zustand";

export interface Meal {
    id: string;
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
}

interface MealStore {
    meals: Meal[];
    addMeal: (meal: Meal) => void;
}

export const useMealStore = create<MealStore>((set) => ({
    meals: [],
    addMeal: (meal) => 
        set((state) => ({ meals: [...state.meals, meal] })),
}));