import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

const conditions = [
  { id: '1', label: 'Acne', icon: require('@/assets/images/acne.jpg') },
  { id: '2', label: 'Wrinkles', icon: require('@/assets/images/wrinkles.jpg') },
  { id: '3', label: 'Pigmentation', icon: require('@/assets/images/pig.jpg') },
  { id: '4', label: 'Dullness', icon: require('@/assets/images/dullness.png') },
  { id: '5', label: 'Others', icon: require('@/assets/images/others.png') },
];

export default function Conditions() {
  const [selectedCondition, setSelectedCondition] = useState(null);
  const router = useRouter();

  const handleNext = () => {
    if (!selectedCondition) {
      alert('Please select a condition');
      return;
    }
    router.push('/AnalyzeScreen'); // Update with your actual route
  };

  const renderItem = ({ item }) => {
    const isSelected = selectedCondition === item.label;
    return (
      <TouchableOpacity
        style={[styles.option, isSelected && styles.optionSelected]}
        onPress={() => setSelectedCondition(item.label)}
      >
        <Image source={item.icon} style={styles.icon} />
        <Text style={styles.label}>{item.label}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <LinearGradient
        colors={['rgb(253, 243, 247)', 'rgb(250, 246, 250)', 'rgb(252, 252, 243)']}
        style={styles.container}
      >
        <Text style={styles.title}>Select Your Skin Concern</Text>

        <View style={styles.flexContainer}>
          <FlatList
            data={conditions}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            numColumns={2}
            contentContainerStyle={styles.grid}
            showsVerticalScrollIndicator={false}
          />
        </View>

        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextText}>Next</Text>
        </TouchableOpacity>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    alignItems: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
  },
  flexContainer: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  grid: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 30,
  },
  option: {
    width: Dimensions.get('window').width * 0.4,
    height: 140,
    backgroundColor: 'rgba(153, 163, 254, 0.19)',
    borderRadius: 20,
    margin: 10,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionSelected: {
    borderColor: '#efe8f5ff',
    backgroundColor: 'rgb(216, 227, 226)',
  },
  icon: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  nextButton: {
    backgroundColor: '#44106B',
    paddingVertical: 16,
    paddingHorizontal: 80,
    borderRadius: 27,
    marginTop: 20,
    marginBottom: 90, // Pushes button above bottom
  },
  nextText: {
    color: 'white',
    fontSize: 19,
    fontWeight: 'bold',
  },
});
