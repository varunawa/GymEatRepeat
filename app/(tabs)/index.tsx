import { Text, View, FlatList, StyleSheet, Pressable } from "react-native";
import { useMealStore } from "../store/meals";
import { router } from "expo-router";
import { useState } from "react";


export default function Index() {
  const meals = useMealStore((state) => state.meals);

  const totals = meals.reduce(
    (acc, meal) => ({
      calories: acc.calories + meal.calories,
      protein: acc.protein + meal.protein,
      carbs: acc.carbs + meal.carbs,
      fat: acc.fat + meal.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>GymEatRepeat</Text>
      </View>

      {/* Macro Bar */}
      <View style={styles.macroBar}>
        <Macro label="Calories" value={`${totals.calories}`} />
        <Macro label="Protein" value={`${totals.protein}g`} />
        <Macro label="Carbs" value={`${totals.carbs}g`} />
        <Macro label="Fat" value={`${totals.fat}g`} />
      </View>

      {/* Meals */}
      <FlatList
        data={meals}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <View style={styles.meal}>
            <View style={styles.mealHeader}>
              <Text style={styles.mealName}>{item.name}</Text>
              <Text style={styles.mealCalories}>{item.calories} kcal</Text>
            </View>

            <View style={styles.macroRow}>
              <Text>P {item.protein}g</Text>
              <Text>C {item.carbs}g</Text>
              <Text>F {item.fat}g</Text>
            </View>
          </View>
        )}
      />

      {/* Add Meal */}
      <View style={styles.buttonWrapper}>
        <Pressable style={styles.addButton} onPress={() => router.push("/(modals)/add-meal")}>
          <Text style={styles.addButtonText}>Add Meal</Text>
        </Pressable>
      </View>
    </View>
  );

  function Macro({ label, value }: {label: string; value: string }){
    return(
      <View style={styles.macroItem}>
        <Text style={styles.macroLabel}>{label}</Text>
        <Text style={styles.macroValue}>{value}</Text>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    backgroundColor: "#0F172A",
    paddingVertical: 20,
    alignItems: "center",
  },
  headerTitle: {
    color: "#FFF",
    fontSize: 20,
    fontWeight: "700",
  },
  macroBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#111827",
    paddingVertical: 16,
  },
  macroItem: {
    alignItems: "center",
  },
  macroLabel: {
    color: "#9CA3AF",
    fontSize: 12,
  },
  macroValue: {
    color: "#E5E7EB",
    fontSize: 16,
    fontWeight: "700",
  },
  meal: {
    backgroundColor: "#FFF",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  mealHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  mealName: {
    fontSize: 16,
    fontWeight: "700",
  },
  mealCalories: {
    fontWeight: "600",
    color: "#22C55E",
  },
  macroRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  buttonWrapper: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
  },
  addButton: {
    backgroundColor: "#22C55E",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  addButtonText: {
    color: "#FFF",
    fontWeight: "700",
  },
});
