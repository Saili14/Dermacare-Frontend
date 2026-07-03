import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function ReportScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  // Optional params (as strings). If not provided, fallback to your defaults.
  const skinTypePct = Number(typeof params.skinType === 'string' ? params.skinType : '70'); // default 70
  const acnePct = Number(typeof params.acne === 'string' ? params.acne : '60');             // default 60

  const reportData = [
    { label: 'Skin Type (Oily)', value: skinTypePct },
    { label: 'Acne', value: acnePct },
  ];

  const getColor = (value: number) => {
    if (value <= 40) return '#f44336';
    if (value <= 70) return '#ff9800';
    return '#4caf50';
  };

  const getEmoji = (value: number) => {
    if (value <= 40) return '😟';
    if (value <= 70) return '😐';
    return '😊';
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Here’s Your Skin Health Report</Text>

      {reportData.map((item, index) => (
        <View key={index} style={styles.reportItem}>
          <View style={styles.labelRow}>
            <Text style={styles.label}>{item.label}</Text>
            <Text style={styles.emoji}>{getEmoji(item.value)}</Text>
          </View>

          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${Math.max(0, Math.min(100, item.value))}%`, backgroundColor: getColor(item.value) },
              ]}
            />
          </View>

          <Text style={styles.percentage}>{Math.round(item.value)}%</Text>
        </View>
      ))}

      <TouchableOpacity style={styles.button} onPress={() => router.push('/chooseone')}>
        <Text style={styles.buttonText}>View Recommendations →</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingTop: 170, paddingBottom: 200, paddingHorizontal: 29, backgroundColor: '#f0f8f0ff' },
  heading: { fontSize: 20, fontWeight: '600', marginBottom: 30, textAlign: 'left' },
  reportItem: { marginBottom: 40 },
  labelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  label: { fontSize: 16, fontWeight: '500', marginBottom: 6 },
  emoji: { fontSize: 18, marginBottom: 6 },
  progressBar: { height: 10, width: '100%', backgroundColor: '#e0e0e0', borderRadius: 5, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 5 },
  percentage: { marginTop: 4, fontSize: 12, color: '#555' },
  button: { marginTop: 0.9, backgroundColor: '#2196f3', paddingVertical: 19, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});
