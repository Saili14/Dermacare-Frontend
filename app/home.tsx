import { Picker } from '@react-native-picker/picker';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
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
  const router = useRouter();
  const [gender, setGender] = useState('');
  const [name, setName] = useState('');
  const [selectedType, setSelectedType] = useState('');

  const skinTypes = [
    { type: 'Oily', img: require('@/assets/images/oily.png') },
    { type: 'Dry', img: require('@/assets/images/dry.png') },
    { type: 'Combination', img: require('@/assets/images/comb.png') },
    { type: 'Sensitive', img: require('@/assets/images/sensitive.png') },
    { type: 'Normal', img: require('@/assets/images/normal.png') },
  ];

  return (
    <LinearGradient
      colors={['rgb(255, 253, 254)', 'rgb(252, 243, 255)', 'rgb(255, 255, 248)']}
      style={styles.container}
    >
      <Image
        source={require('@/assets/images/skin.png')}
        style={styles.profileImage}
      />

      <Text style={styles.title}>Select your Skin Type</Text>

      <View style={styles.optionsRow}>
        {skinTypes.map((item) => (
          <TouchableOpacity
            key={item.type}
            style={[
              styles.optionContainer,
              selectedType === item.type && { backgroundColor: '#e8d4fbff', borderRadius: 15 },
            ]}
            onPress={() => setSelectedType(item.type)}
          >
            <View style={styles.optionBorder}>
              <Image source={item.img} style={styles.optionImage} />
            </View>
            <Text style={styles.optionLabel}>{item.type}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/condition-as')}
      >
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 34,
  },
  profileImage: {
    width: 120,
    height: 100,
    borderRadius: 10,
    marginTop: 30,
  },
  inputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginVertical: 20,
  },
  input: {
    flex: 1,
    marginRight: 7,
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 13,
    fontSize: 16,
    borderColor: '#ccc',
    borderWidth: 1,
  },
  dropdownContainer: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 13,
    borderColor: '#ccc',
    borderWidth: 1,
    justifyContent: 'center',
  },
  picker: {
    height: 45,
    width: '100%',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 9,
    color: '#333',
  },
  optionsRow: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    marginVertical: 10,
  },
  optionContainer: {
    alignItems: 'center',
    margin: 8,
  },
  optionBorder: {
    borderWidth: 2,
    borderColor: '#44106B',
    borderRadius: 50,
    padding: 10,
    backgroundColor: '#fff',
  },
  optionImage: {
    width: 60,
    height: 60,
  },
  optionLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 6,
    color: '#222',
  },
  button: {
    backgroundColor: '#44106B',
    paddingVertical: 16,
    paddingHorizontal: 80,
    borderRadius: 27,
    marginTop: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 19,
    fontWeight: 'bold',
  },
});
