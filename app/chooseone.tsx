import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useState } from "react";
import { BASE_URL } from "../config/apiConfig";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import HomeRemedies from "./homeremedies";
import PersonalizedSkincare from "./personalisedskincare";

export default function ChooseOne() {
  const [recommendations, setRecommendations] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [screen, setScreen] = useState<'choose' | 'home' | 'personal'>('choose');

  const condition = "acne"; // temporary hardcoded

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const response = await fetch(`${BASE_URL}/recommendations/acne`)
        const data = await response.json();
        console.log("📌 API Response:", data);
        setRecommendations(data);
      } catch (error) {
        console.error("Error fetching recommendations:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, []);

  // Render Home Remedies screen
  if (screen === 'home' && recommendations) {
    return <HomeRemedies data={recommendations.home_remedies} />;
  }

  // Render Personalized Skincare screen
  if (screen === 'personal' && recommendations) {
    return <PersonalizedSkincare data={recommendations.personalized} />;
  }

  // Loading state
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading recommendations...</Text>
      </View>
    );
  }

  // Error state
  if (!recommendations) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>No recommendations available</Text>
      </View>
    );
  }

  // Default ChooseOne screen
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose Your Path</Text>
      <Text style={styles.subtitle}>
        Get personalized suggestions or explore natural home remedies.
      </Text>

      {/* Home Remedies Button */}
      <TouchableOpacity
        style={styles.buttonWrapper}
        onPress={() => setScreen('home')}
      >
        <LinearGradient
          colors={["#8add80ff", "#f5fac4ff"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.button}
        >
          <Text style={styles.buttonText}>🏡 Home Remedies</Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* Personalized Skincare Button */}
      <TouchableOpacity
        style={styles.buttonWrapper}
        onPress={() => setScreen('personal')}
      >
        <LinearGradient
          colors={["#fba8dbff", "#c2e9fb"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.button}
        >
          <Text style={styles.buttonText}>💆 Personalized Skincare</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 90,
    paddingHorizontal: 20,
    paddingTop:0,
    backgroundColor: "#f7e3f0ff",
    justifyContent: "center",
    alignItems: "center",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 8,
    fontSize: 16,
    color: "#555",
  },
  errorText: {
    fontSize: 16,
    color: "red",
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#222",
    marginBottom: 10,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 40,
    paddingHorizontal: 20,
  },
  buttonWrapper: {
    width: "100%",
    marginVertical: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    borderRadius: 14,
  },
  button: {
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },
});
