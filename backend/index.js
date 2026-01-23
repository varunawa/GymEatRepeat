import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import "dotenv/config";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/analyse-meal", async (req, res) => {
    const { query } = req.body;

    if (!query || typeof query !== "string"){
        return res.status(400).json({ error:"Invalid meal query" });
    }

    try {
        const response = await fetch(
            `https://api.nal.usda.gov/fdc/v1/foods/search?api_key=${process.env.USDA_API_KEY}`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ 
                    query,
                    pageSize: 1,
                }),
            }
        );

        const data = await response.json();

        if (!data.foods || data.foods.length === 0) {
            return res.status(404).json({ error: "No food found" });
        }

        const food = data.foods[0];
        
        // USDA macros come in as an array
        const nutrients = food.foodNutrients || [];

        const getNutrient = (name) => {
            const nutrient = nutrients.find(
              (n) => n.nutrientName === name
            );
            return nutrient ? Math.round(nutrient.value) : 0;
          };

        res.json({
            name: food.description,
            calories: getNutrient("Energy"),
            protein: getNutrient("Protein"),
            carbs: getNutrient("Carbohydrate, by difference"),
            fat: getNutrient("Total lipid (fat)"),
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to analyse meal" });
    }
});

app.listen(3001, () => {
    console.log("Backend running on http://localhost:3001");
});