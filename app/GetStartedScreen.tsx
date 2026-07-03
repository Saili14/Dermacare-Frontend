import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function GetStartedScreen() {
  const router = useRouter();  // Added router hook

  return (
    <View style={styles.container}>

      {/* Fullscreen Image */}
      <Image
        source={require('@/assets/images/getting.png')}  // Update with your actual image name
        style={styles.image}
        resizeMode="cover"
      />

      {/* Gradient Section */}
      <LinearGradient
        colors={['transparent', '#ffd9ec']}
        style={styles.gradientArea}
      >
        <View style={styles.textArea}>
          <Text style={styles.title}>Let’s begin your Journey to</Text>
          <Text style={styles.subtitle}>Healthier Skin</Text>
          <Text style={styles.description}>
            Get accurate skin analysis, home remedies, and science-backed routines — all in one place.
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push('/signupscreen')}  // Added navigation to home screen
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Get Started</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    width: width,
    height: height,
    position: 'absolute',
    top: 0,
    left: 0,
  },
  gradientArea: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  textArea: {
    paddingHorizontal: 39,
    paddingBottom: 80,
    alignItems: 'center',
  },
  title: {
    fontSize: 29,
    fontWeight: '700',
    color: '#000',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#800080',
    textAlign: 'center',
    marginVertical: 7,
  },
  description: {
    fontSize: 16,
    color: '#555',
    fontWeight: 'regular',
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#44106B',
    paddingVertical: 16,
    paddingHorizontal: 80,
    borderRadius: 20,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 17,
  },
});
