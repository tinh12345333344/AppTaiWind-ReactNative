import React from 'react';
import { View, Text, Image, ScrollView, Button, StyleSheet } from 'react-native';

export default function DetailsScreen({ route, navigation }) {
  const { movie } = route.params;
  
  return (
    <ScrollView style={styles.container}>
      <Image source={movie.image} style={styles.poster} />
      <Text style={styles.title}>{movie.title}</Text>
      <Text style={styles.details}>{movie.genre} | {movie.year}</Text>
      <Text style={styles.rating}>⭐ {movie.rating}</Text>
      <Text style={styles.description}>This is a great movie!</Text>
      <Button title="Back to List" onPress={() => navigation.goBack()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  poster: {
    width: '100%',
    height: 320,
    borderRadius: 12,
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  details: {
    color: '#6b7280',
    marginBottom: 4,
  },
  rating: {
    color: '#facc15',
    marginBottom: 12,
  },
  description: {
    marginBottom: 20,
  },
});
