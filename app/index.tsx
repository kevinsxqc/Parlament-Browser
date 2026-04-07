import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { useRouter } from 'expo-router';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text variant="headlineLarge" style={styles.title}>
        Parliament Browser
      </Text>
      <Text variant="bodyLarge" style={styles.subtitle}>
        Explore members of Ålands lagting
      </Text>
      <Button mode="contained" onPress={() => router.push('/members')} style={styles.button}>
        View Members
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    marginBottom: 30,
    textAlign: 'center',
  },
  button: {
    width: '60%',
  },
});