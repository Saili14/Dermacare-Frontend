import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useLayoutEffect } from "react";

const { width, height } = Dimensions.get('window');

const images = [
  require('@/assets/images/getting.png'),
  require('@/assets/images/teatree.jpg'),
  require('@/assets/images/green.png'),
  require('@/assets/images/oilss.jpg')
];

export default function GetStartedScreen() {
  const navigation = useNavigation(); // ✅ only ONCE

  const [imageIndex, setImageIndex] = useState(0);

  // ✅ Hide header
  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, [navigation]);

  // ✅ Image auto change
  useEffect(() => {
    const interval = setInterval(() => {
      setImageIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>
      {/* Half-Screen Image */}
      <Image
        source={images[imageIndex]}
        style={styles.image}
        resizeMode="cover"
      />

      {/* Lower Half Gradient & Text */}
      <LinearGradient
        colors={['transparent', '#fffecbff', '#f7dcf7ff']}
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
            onPress={() => navigation.navigate('signupscreen')}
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
    marginTop: 0,
  },
  image: {
    width: width,
    height: height * 0.6, // Half screen height
  },
  gradientArea: {
    position: 'absolute',
    bottom: 0,
    width: width,
    height: height * 0.6,
    flex: 1,
    justifyContent: 'flex-end',
  },
  textArea: {
    alignItems: "center",
    paddingHorizontal: 30,
    paddingBottom: 80,
    marginTop: 0
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    color: '#000',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#c0ba0cff',
    textAlign: 'center',
    marginVertical: 5,
  },
  description: {
    fontSize: 17,
    fontWeight: 'regular',
    color: '#555',
    textAlign: 'center',
    marginBottom: 17,
  },
  button: {
    backgroundColor: '#44106B',
    paddingVertical: 17,
    paddingHorizontal: 100,
    borderRadius: 18,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 19,
  },
});
