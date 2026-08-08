import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Linking } from 'react-native';

export default function BookingCard({ item }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.imageUrl }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.type}>{item.type}</Text>
        <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.price}>{item.price}</Text>
        <TouchableOpacity 
          style={styles.button} 
          onPress={() => Linking.openURL(item.bookingUrl)}
        >
          <Text style={styles.buttonText}>Book Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: 220, backgroundColor: '#fff', borderRadius: 12, marginRight: 15, elevation: 4, overflow: 'hidden', marginBottom: 10 },
  image: { width: '100%', height: 100 },
  info: { padding: 10 },
  type: { fontSize: 10, color: '#4CAF50', fontWeight: 'bold', marginBottom: 4 },
  title: { fontSize: 14, fontWeight: 'bold', color: '#333' },
  price: { fontSize: 16, color: '#2ecc71', marginVertical: 5, fontWeight: '700' },
  button: { backgroundColor: '#4CAF50', padding: 8, borderRadius: 6, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' }
}); 