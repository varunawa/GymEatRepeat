import { View, Text, TextInput, Pressable, StyleSheet, ScrollView } from "react-native";
import { useState } from "react";
import { router } from "expo-router";
import { useMealStore } from "../store/meals";
import { nanoid } from "nanoid";

export default function ManualMeal() {
    const [name, setName] = useState("");
    const [calories, setCalories] = useState("");
    const [protein, setProtein] = useState("");
    const [carbs, setCarbs] = useState("");
    const [fat, setFat] = useState("");

    const addMeal = useMealStore((state) => state.addMeal);

    const handleSave = () => {
      addMeal({
        id: nanoid(),
        name,
        calories: Number(calories),
        protein: Number(protein),
        carbs: Number(carbs),
        fat: Number(fat),
      })

      setName("");
      setCalories("");
      setProtein("");
      setCarbs("");
      setFat("");
            
      router.replace("/");
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.title}>Add Meal Manually</Text>
    
          <View style={styles.card}>
            <TextInput
              placeholder="Meal name"
              style={styles.input}
              value={name}
              onChangeText={setName}
            />
    
            <TextInput
              placeholder="Calories"
              keyboardType="numeric"
              style={styles.input}
              value={calories}
              onChangeText={setCalories}
            />
    
            <View style={styles.row}>
              <TextInput
                placeholder="Protein (g)"
                keyboardType="numeric"
                style={[styles.input, styles.half]}
                value={protein}
                onChangeText={setProtein}
              />
              <TextInput
                placeholder="Carbs (g)"
                keyboardType="numeric"
                style={[styles.input, styles.half]}
                value={carbs}
                onChangeText={setCarbs}
              />
            </View>
    
            <TextInput
              placeholder="Fat (g)"
              keyboardType="numeric"
              style={styles.input}
              value={fat}
              onChangeText={setFat}
            />
          </View>
    
          <Pressable style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveText}>Save Meal</Text>
          </Pressable>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
      flexGrow: 1,
      backgroundColor: "#F9FAFB",
      padding: 24,
    },
  
    title: {
      fontSize: 22,
      fontWeight: "700",
      color: "#111827",
      marginBottom: 20,
      textAlign: "center",
    },
  
    card: {
      backgroundColor: "#FFFFFF",
      borderRadius: 16,
      padding: 16,
      marginBottom: 24,
      shadowColor: "#000",
      shadowOpacity: 0.05,
      shadowOffset: { width: 0, height: 2 },
      shadowRadius: 6,
      elevation: 3,
    },
  
    input: {
      backgroundColor: "#F9FAFB",
      borderRadius: 10,
      paddingVertical: 14,
      paddingHorizontal: 16,
      fontSize: 16,
      color: "#111827",
      borderWidth: 1,
      borderColor: "#E5E7EB",
      marginBottom: 12,
    },
  
    row: {
      flexDirection: "row",
      gap: 12,
    },
  
    half: {
      flex: 1,
    },
  
    saveButton: {
      backgroundColor: "#22C55E",
      paddingVertical: 16,
      borderRadius: 14,
      alignItems: "center",
      shadowColor: "#22C55E",
      shadowOpacity: 0.3,
      shadowOffset: { width: 0, height: 4 },
      shadowRadius: 8,
      elevation: 4,
    },
  
    saveText: {
      color: "#FFFFFF",
      fontSize: 16,
      fontWeight: "700",
      letterSpacing: 0.4,
    },
  });