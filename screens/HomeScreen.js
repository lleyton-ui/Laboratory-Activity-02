import React from 'react';
import { View, Text, Button, StyleSheet, ScrollView, Image } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Replace with your image path or URL */}
      <Image
        source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
        style={styles.logo}
      />
      <Text style={styles.welcome}>Welcome Lleyton!!</Text>
      <Button
        title="Go Back to Login"
        onPress={() => navigation.navigate('Login')}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 20,
  },
  logo: {
    width: 300,
    height: 100,
    marginBottom: 20,
    resizeMode: 'contain',
  },
  welcome: {
    fontSize: 20,
    marginBottom: 20,
  },
});