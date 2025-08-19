import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  const movies = [
    {
      id: 1,
      title: "Avatar 2",
      year: 2022,
      rating: 8.1,
      genre: "Sci-Fi",
      image: require("../assets/avatar.jpg"),
    },
    {
      id: 2,
      title: "Avengers: Endgame",
      year: 2019,
      rating: 8.4,
      genre: "Action",
      image: require("../assets/spiderman.jpg"),
    },
    {
      id: 3,
      title: "The Batman",
      year: 2022,
      rating: 7.9,
      genre: "Crime",
      image: require("../assets/batman.jpg"),
    },
    {
      id: 4,
      title: "Inception",
      year: 2010,
      rating: 8.8,
      genre: "Thriller",
      image: require("../assets/inception.jpg"),
    },
    {
      id: 5,
      title: "Interstellar",
      year: 2014,
      rating: 8.6,
      genre: "Sci-Fi",
      image: require("../assets/interstellar.jpg"),
    },
  ];

  const renderMovie = ({ item }) => (
    <TouchableOpacity
      style={styles.movieContainer}
      onPress={() => navigation.navigate('Details', { movie: item })}
    >
      <Image source={item.image} style={styles.movieImage} />
      <View style={styles.movieInfo}>
        <Text style={styles.movieTitle}>{item.title}</Text>
        <Text style={styles.movieDetails}>{item.genre} | {item.year}</Text>
        <Text style={styles.movieRating}>⭐ {item.rating}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.rowContainer}>
        <Image
            source={require('../assets/logo.jpg')}
            style={styles.image}
        />
        <Text style={styles.header}>Movie List</Text>
      </View>
      <FlatList
        data={movies}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderMovie}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    padding: 16,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  movieContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
    elevation: 2,
  },
  movieImage: {
    width: 96,
    height: 144,
    borderRadius: 8,
    marginRight: 16,
  },
  movieInfo: {
    justifyContent: 'center',
    flex: 1,
  },
  movieTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  movieDetails: {
    color: '#6b7280',
    marginBottom: 4,
  },
  movieRating: {
    color: '#facc15',
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 40, // bo tròn (vòng tròn vì width = height)
    borderWidth: 2,
    borderColor: '#ccc',
    marginLeft:10,
    marginRight: 10, // khoảng cách với chữ
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5, // Android bóng đổ
  headerRow: {
    flexDirection: 'row', // xếp ảnh và chữ ngang hàng
    alignItems: 'center', // căn giữa theo chiều d
}}});
