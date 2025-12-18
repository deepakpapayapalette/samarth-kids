import React, { useEffect } from 'react';
import { View, Text, Image, StyleSheet, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

const { width } = Dimensions.get('window');

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    // Navigate to tabs after 3 seconds
    const timer = setTimeout(() => {
      router.replace('/onboarding');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      {/* Logo Section */}
      <View style={styles.logoContainer}>
        {/* Using splash-icon as existing logo - assuming it's the star-person */}
        <Image
          source={require('../assets/images/project/logo.jpg')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.title}>Samarth Kids</Text>
      </View>

      {/* Tagline Section */}
      <View style={styles.taglineContainer}>
        <View style={styles.orangeBar}>
             <Text style={styles.taglineText}>Empowering Students - Transforming India</Text>
        </View>
        <Text style={styles.subTagline}>Vikasit Bharat @ 2047 - Journey begins</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    width: width * 0.5, // 50% of screen width
    height: width * 0.5,
    marginBottom: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#005696', // Estimated Blue Color
    marginTop: 10,
  },
  taglineContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: 20,
  },
  orangeBar: {
    backgroundColor: '#F4911E', // Estimated Orange Color
    width: '90%',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 10,
  },
  taglineText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subTagline: {
    color: '#005696', // Matching blue
    fontSize: 12,
    marginTop: 5,
  },
});
