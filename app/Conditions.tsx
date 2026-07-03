import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, FlatList } from 'react-native';

const conditions = [
  { id: '1', label: 'Acne', icon: require('@/assets/images/acne.jpg') },
  { id: '2', label: 'Wrinkles', icon: require('@/assets/images/wrinkles.jpg') },
  { id: '3', label: 'Pigmentation', icon: require('@/assets/images/pig.jpg') },
  { id: '4', label: 'Dullness', icon: require('@/assets/images/dullness.png') },
  { id: '5', label: 'Others', icon: require('@/assets/images/others.png') },
];

export default function Conditions({ navigation }) {
  const [selectedCondition, setSelectedCondition] = useState(null);

  const handleNext = () => {
    if (!selectedCondition) {
      alert('Please select a condition');
      return;
    }
    navigation.navigate('NextScreenAfterCondition', { skinCondition: selectedCondition });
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
    <View style={styles.container}>
      <Text style={styles.title}>Select your Skin Condition</Text>

      <FlatList
        data={conditions}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.grid}
      />

      <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
        <Text style={styles.nextText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
    backgroundColor: 'white',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },
  grid: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  option: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 10,
  },
  optionSelected: {
    borderColor: '#87d97aff', // purple
  },
  icon: {
    width: 50,
    height: 50,
    marginBottom: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
  },
  nextButton: {
    backgroundColor: '#44106B',
    paddingVertical: 16,
    borderRadius: 10,
    marginTop: 50,
    alignItems: 'center',
  },
  nextText: {
    color: 'white',
    fontSize: 16,
  },
});
