import { Picker } from '@react-native-picker/picker'; // make sure you install this if not already
import React, { useState } from 'react';
import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const [name, setName] = useState('');
  const [gender, setGender] = useState('');
  const [selectedSkinType, setSelectedSkinType] = useState<string | null>(null);

  const skinTypes = [
    { type: 'Oily', image: require('@/assets/images/oily.png') },
    { type: 'Dry', image: require('@/assets/images/dry.png') },
    { type: 'Combination', image: require('@/assets/images/comb.png') },
    { type: 'Sensitive', image: require('@/assets/images/sensitive.png') },
    { type: 'Normal', image: require('@/assets/images/normal.png') },
  ];

  return (
    <View style={styles.container}>

      {/* Profile Image */}
      <Image
        source={require('@/assets/images/skin.png')}
        style={styles.profileImage}
        resizeMode="contain"
      />

      {/* Skin Type Selection */}
      <Text style={styles.skinTypeTitle}>Select your Skin Type</Text>

      <View style={styles.skinTypeGrid}>
        {skinTypes.map((item) => (
          <TouchableOpacity
            key={item.type}
            style={[
              styles.skinTypeItem,
              selectedSkinType === item.type && styles.selectedSkinType,
            ]}
            onPress={() => setSelectedSkinType(item.type)}
          >
            <Image source={item.image} style={styles.skinTypeImage} />
            <Text style={styles.skinTypeLabel}>{item.type}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Next Button */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  profileImage: {
    width: width * 0.4,
    height: width * 0.4,
    borderRadius: 999,
    marginBottom: 20,
  },
  inputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 20,
  },
  inputBox: {
    width: '48%',
    height: 45,
    backgroundColor: '#f2fbfc',
    borderRadius: 12,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#000',
  },
  pickerWrapper: {
    width: '48%',
    height: 45,
    backgroundColor: '#f2fbfc',
    borderRadius: 12,
    justifyContent: 'center',
  },
  picker: {
    width: '100%',
    height: 45,
    color: '#000',
  },
  skinTypeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#000',
  },
  skinTypeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 40,
  },
  skinTypeItem: {
    width: width * 0.25,
    alignItems: 'center',
    margin: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 50,
    padding: 10,
    backgroundColor: '#fff',
  },
  selectedSkinType: {
    borderColor: '#800080',
    backgroundColor: '#fce6ff',
  },
  skinTypeImage: {
    width: 40,
    height: 40,
    marginBottom: 5,
  },
  skinTypeLabel: {
    fontSize: 12,
    textAlign: 'center',
    color: '#000',
  },
  button: {
    backgroundColor: '#44106B',
    paddingVertical: 15,
    paddingHorizontal: 80,
    borderRadius: 20,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 17,
  },
});
