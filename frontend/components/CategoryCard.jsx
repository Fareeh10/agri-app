import React from 'react';
import { Image, Pressable, StyleSheet, Text } from 'react-native';

export default function CategoryCard({ item, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.pressed,
      ]}
    >
      <Image
        source={item.image}
        style={styles.image}
      />

      <Text style={styles.name}>
        {item.name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5EAE5',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    width: '47%',
    height: '47%',
    padding: 15,
    aspectRatio: 1,
    borderRadius: 17,
    // iOS Shadow
    shadowColor: '#142D19',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    // Android Shadow
    elevation: 2,
  },

  pressed: {
    opacity: 0.75,
  },

  image: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
    marginBottom: 10,
  },

  name: {
    // fontSize: 14,
    fontWeight: '500',
  },
});