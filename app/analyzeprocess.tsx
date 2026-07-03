import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

export default function AnalyzeProcess() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const currentImage = params.imageuri as string;
  const disease = params.diseaseLabel as string;
  const severity = params.severityResult as string;

  // ✅ SAFE parsing
  let remedies: string[] = [];
  let recommendations: string[] = [];

  try {
    remedies = params.remedies
      ? JSON.parse(params.remedies as string)
      : [];
  } catch {
    remedies = [];
  }

  try {
    recommendations = params.recommendations
      ? JSON.parse(params.recommendations as string)
      : [];
  } catch {
    recommendations = [];
  }

  const [previousImage, setPreviousImage] = React.useState<string | null>(null);
  const [previousSeverity, setPreviousSeverity] = React.useState<string>("");

  React.useEffect(() => {
    const loadPrevious = async () => {
      try {
        const prevImg = await AsyncStorage.getItem("PREVIOUS_IMAGE_URI");
        const prevSev = await AsyncStorage.getItem("PREVIOUS_SEVERITY");

        if (prevImg) setPreviousImage(prevImg);
        if (prevSev) setPreviousSeverity(prevSev);
      } catch {}
    };
    loadPrevious();
  }, []);

  // 🔥 CORRECT SEVERITY SCORE
  // 🔥 CORRECT SEVERITY SCORE
  const getScore = (sev: string, dis?: string) => {
    if (!sev || sev === "Unknown") return 0;

  // Handle healthy explicitly
    if (dis?.toLowerCase() === "healthy") return 0;
    if (sev === "Healthy") return 0;

    if (sev === "Low") return 1;
    if (sev === "Moderate") return 2;
    if (sev === "High") return 3;

  return 0;
};

// 👉 CURRENT (use current disease)
  const currentScore = getScore(severity, disease);

// 👉 PREVIOUS (DO NOT use current disease ❗)
  const previousScore = getScore(previousSeverity);

  // 🔥 CONDITION LOGIC
  let conditionText = "⚠️ Condition Stable";

  if (currentScore > previousScore) {
    conditionText = "⚠️ Condition Worsened";
  } else if (currentScore < previousScore) {
    conditionText = "✅ Condition Improved";
  }

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <LinearGradient
        colors={["#cdeef4ff", "#faf8e3ff"]}
        style={styles.container}
      >
        {/* Images */}
        <View style={styles.imageRow}>
          <View style={styles.imageBox}>
            <Text style={styles.label}>Before</Text>
            {previousImage ? (
              <Image source={{ uri: previousImage }} style={styles.image} />
            ) : (
              <View style={styles.imagePlaceholder} />
            )}
          </View>

          <View style={styles.imageBox}>
            <Text style={styles.label}>After</Text>
            {currentImage ? (
              <Image source={{ uri: currentImage }} style={styles.image} />
            ) : (
              <View style={styles.imagePlaceholder} />
            )}
          </View>
        </View>

        {/* Status */}
        <View style={styles.statusBox}>
          <Text style={styles.statusText}>{conditionText}</Text>
          <Text style={styles.subText}>
            Severity: {previousScore} → {currentScore}
          </Text>
        </View>

        {/* Disease */}
        <View style={styles.card}>
          <Text style={[styles.cardText, { textAlign: "center" }]}>
            Detected Condition:{" "}
            <Text style={{ color: "#2a4d9b", fontWeight: "bold" }}>
              {disease ? disease.toUpperCase() : "UNKNOWN"}
            </Text>
          </Text>
        </View>

        {/* Severity */}
        <View style={styles.card}>
          <Text style={[styles.cardText, { textAlign: "center" }]}>
            Severity:{" "}
            <Text style={{ color: "#2a4d9b", fontWeight: "bold" }}>
              {severity || "Unknown"}
            </Text>
          </Text>
        </View>

        {/* Remedies */}
        <View style={styles.card}>
          <Text style={styles.remedyTitle}>Home Remedies</Text>

          {remedies.length > 0 ? (
            remedies.map((item, index) => (
              <Text key={index} style={styles.remedyItem}>
                {index + 1}. {item?.trim?.() || ""}
              </Text>
            ))
          ) : (
            <Text style={styles.text}>No remedies available</Text>
          )}
        </View>

        {/* Recommendations */}
        <View style={styles.card}>
          <Text style={styles.remedyTitle}>Recommendations</Text>

          {recommendations.length > 0 ? (
            recommendations.map((item, index) => (
              <Text key={index} style={styles.remedyItem}>
                {index + 1}. {item?.trim?.() || ""}
              </Text>
            ))
          ) : (
            <Text style={styles.text}>No recommendations available</Text>
          )}
        </View>
      </LinearGradient>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },

  imageRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  imageBox: {
    alignItems: "center",
    width: "48%",
  },

  image: {
    width: 140,
    height: 140,
    borderRadius: 12,
  },

  imagePlaceholder: {
    width: 140,
    height: 140,
    backgroundColor: "#ccc",
    borderRadius: 12,
  },

  label: {
    marginBottom: 8,
    fontWeight: "600",
  },

  statusBox: {
    backgroundColor: "#f3dede",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: "center",
  },

  statusText: {
    fontWeight: "bold",
    fontSize: 16,
  },

  subText: {
    marginTop: 5,
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 3,
  },

  cardText: {
    fontSize: 16,
  },

  remedyTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
    color: "#2a4d9b",
  },

  remedyItem: {
    fontSize: 14,
    marginBottom: 2,
  },

  text: {
    fontSize: 14,
    textAlign: "center",
  },
});