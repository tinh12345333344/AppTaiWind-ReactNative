import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';

export default function MovieCard({ movie, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} className="flex-row mb-4 bg-white rounded-xl p-3 shadow-md">
      <Image source={movie.poster} className="w-24 h-36 rounded-lg mr-4" />
      <View className="flex-1 justify-center">
        <Text className="text-lg font-bold mb-1">{movie.title}</Text>
        <Text className="text-gray-500 mb-1">{movie.genre} | {movie.year}</Text>
        <Text className="text-yellow-500 mb-1">⭐ {movie.rating}</Text>
      </View>
    </TouchableOpacity>
  );
}
