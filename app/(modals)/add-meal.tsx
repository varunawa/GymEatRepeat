import { View, Text, Pressable, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function AddMeal(){
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Add a Meal</Text>

            <Pressable
                style={styles.option}
                onPress={() => router.push("/(modals)/manual-meal")}
            >
                <Text style={styles.optionText}>Add Manually</Text>
            </Pressable>

            <Pressable style={[styles.option, styles.disabled]}>
                <Text style={styles.optionText}>AI Track</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 24,
      justifyContent: "center",
    },
    title: {
      fontSize: 22,
      fontWeight: "700",
      marginBottom: 24,
      textAlign: "center",
    },
    option: {
      backgroundColor: "#22C55E",
      padding: 16,
      borderRadius: 12,
      marginBottom: 12,
      alignItems: "center",
    },
    disabled: {
      backgroundColor: "#9CA3AF",
    },
    optionText: {
      color: "#FFF",
      fontWeight: "700",
    },
  });