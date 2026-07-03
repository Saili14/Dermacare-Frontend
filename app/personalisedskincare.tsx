import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

type PersonalizedSkincareProps = { data: string[] };

export default function PersonalizedSkincare({ data }: PersonalizedSkincareProps) {
  if (!data || data.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>No personalized recommendations</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <LinearGradient
        colors={["#fba8dbff", "#99d5f1ff"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <Text style={styles.title}>💆 Personalized Skincare</Text>
      </LinearGradient>

      {data.map((item: string, index: number) => (
        <View key={index} style={styles.card}>
          <Text style={styles.item}>• {item}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#e1eff7ff",
    paddingBottom: 400,
  },
  header: {
    padding: 20,
    borderRadius: 14,
    marginBottom: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#222",
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 3,
  },
  item: {
    fontSize: 17,
    color: "#333",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: { fontSize: 16, color: "red" },
});
