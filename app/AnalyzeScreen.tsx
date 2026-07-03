import { Entypo, Ionicons } from "@expo/vector-icons";
import { BASE_URL } from "../config/apiConfig";
import * as ImagePicker from "expo-image-picker";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../config/firebaseConfig";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function AnalyzeScreen() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  /* ---------- Permissions ---------- */
  const requestPermission = async () => {
    const cam = await ImagePicker.requestCameraPermissionsAsync();
    const gal = await ImagePicker.requestMediaLibraryPermissionsAsync();
    return cam.status === "granted" && gal.status === "granted";
  };

  /* ---------- MAIN ANALYSIS ---------- */
  const analyzeImage = async (uri: string) => {
    try {
      setLoading(true);

      /* ---------- DISEASE API ---------- */
      const diseaseForm = new FormData();
      diseaseForm.append("file", {
        uri,
        name: "photo.jpg",
        type: "image/jpeg",
      } as any);

      const diseaseRes = await fetch(`${BASE_URL}/analyze/disease`, {
        method: "POST",
        body: diseaseForm,
      });

      if (!diseaseRes.ok) {
        throw new Error("Disease API failed");
      }

      const diseaseData = await diseaseRes.json();

      if (!diseaseData?.top?.label) {
        throw new Error("Invalid disease response");
      }

      const disease = diseaseData.top.label;

      // 🚨 Prevent UNKNOWN flow
      if (disease === "unknown" || disease === "uncertain") {
        Alert.alert("Try Again", "Unable to detect properly. Please use a clearer image.");
        return;
      }

      /* ---------- SEVERITY API ---------- */
      const sevForm = new FormData();
      sevForm.append("condition", disease);
      sevForm.append("file", {
        uri,
        name: "photo.jpg",
        type: "image/jpeg",
      } as any);

      const sevRes = await fetch(`${BASE_URL}/analyze/severity`, {
        method: "POST",
        body: sevForm,
      });

      if (!sevRes.ok) {
        throw new Error("Severity API failed");
      }

      const sevData = await sevRes.json();

      console.log("Severity API:", sevData);

      const recommendations = sevData?.recommendations || [];
      const severityLabel = sevData?.severity || "Unknown";
      const remediesList = sevData?.remedies || [];

      /* ---------- Severity Score ---------- */
      let severityScore = 0;

      if (disease === "healthy") severityScore = 0;
      else if (severityLabel === "Low") severityScore = 1;
      else if (severityLabel === "Moderate") severityScore = 2;
      else if (severityLabel === "High") severityScore = 3;

      /* ---------- Image History ---------- */
      const oldCurrent = await AsyncStorage.getItem("CURRENT_IMAGE_URI");

      if (oldCurrent) {
        await AsyncStorage.setItem("PREVIOUS_IMAGE_URI", oldCurrent);
      }

      await AsyncStorage.setItem("CURRENT_IMAGE_URI", uri);

      await new Promise((res) => setTimeout(res, 300));

      const oldSeverity = await AsyncStorage.getItem("CURRENT_SEVERITY");

      if (oldSeverity) {
        await AsyncStorage.setItem("PREVIOUS_SEVERITY", oldSeverity);
      }

      await AsyncStorage.setItem("CURRENT_SEVERITY", severityLabel);
      await new Promise((res) => setTimeout(res, 300));
      /* ---------- Firestore ---------- */
      const uid = auth.currentUser?.uid;

      if (uid) {
        await addDoc(collection(db, "users", uid, "scans"), {
          disease,
          severityLabel,
          severityScore,
          createdAt: serverTimestamp(),
        });
      }

      /* ---------- NAVIGATION ---------- */
      router.push({
        pathname: "/analyzeprocess",
        params: {
          imageuri: uri,
          diseaseLabel: disease,
          severityResult: severityLabel,
          remedies: JSON.stringify(remediesList),
          recommendations: JSON.stringify(recommendations),
        },
      });

    } catch (e: any) {
      console.log("ERROR:", e);
      Alert.alert("Error", e.message || "Analysis failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  /* ---------- Camera ---------- */
  const openCamera = async () => {
    if (!(await requestPermission())) return;

    const res = await ImagePicker.launchCameraAsync({ quality: 1 });

    if (!res.canceled) {
      analyzeImage(res.assets[0].uri);
    }
  };

  /* ---------- Gallery ---------- */
  const pickGallery = async () => {
    if (!(await requestPermission())) return;

    const res = await ImagePicker.launchImageLibraryAsync({ quality: 1 });

    if (!res.canceled) {
      analyzeImage(res.assets[0].uri);
    }
  };

  return (
    <LinearGradient colors={["#cdeef4ff", "#faf8e3ff"]} style={styles.container}>
      <Text style={styles.title}>Analyze Your Skin</Text>

      <TouchableOpacity style={styles.box} onPress={openCamera}>
        <Ionicons name="camera" size={40} color="#6a88cfff" />
        <Text style={styles.label}>Camera</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.box} onPress={pickGallery}>
        <Entypo name="image" size={40} color="#6a88cfff" />
        <Text style={styles.label}>Gallery</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" style={{ marginTop: 20 }} />}
    </LinearGradient>
  );
}

/* ---------- STYLES (UNCHANGED) ---------- */
const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 80, alignItems: "center" },
  title: { fontSize: 26, fontWeight: "700", marginBottom: 40 },
  box: {
    width: "80%",
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 16,
    alignItems: "center",
    marginVertical: 12,
    elevation: 4,
  },
  label: { marginTop: 10, fontSize: 18, fontWeight: "600" },
});