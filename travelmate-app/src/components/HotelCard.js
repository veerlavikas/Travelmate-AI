// components/HotelCard.js
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { Ionicons } from '@expo/vector-icons';

export default function HotelCard({ hotel, onBook }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: hotel.imageUrl || "https://images.unsplash.com/photo-1566073771259-6a8506099945" }} style={styles.image} />
      
      <View style={styles.infoContainer}>
        <View style={styles.titleRow}>
          <Text style={styles.name} numberOfLines={1}>{hotel.title}</Text>
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={12} color="#fff" />
            <Text style={styles.ratingText}>4.8</Text>
          </View>
        </View>
        
        <Text style={styles.location}><Ionicons name="location-outline" size={12}/> {hotel.city || "Prime Location"}</Text>
        
        <View style={styles.priceRow}>
          <View>
            <Text style={styles.priceLabel}>Live Price</Text>
            <Text style={styles.price}>{hotel.price}</Text>
          </View>
          <TouchableOpacity style={styles.button} onPress={onBook}>
            <Text style={styles.btnText}>View Deal</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", borderRadius: 20, marginBottom: 20, shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 15, elevation: 5, overflow: "hidden" },
  image: { width: "100%", height: 180 },
  infoContainer: { padding: 15 },
  
  titleRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 5 },
  name: { fontSize: 18, fontWeight: "bold", color: "#111", flex: 1, marginRight: 10 },
  ratingBadge: { flexDirection: "row", backgroundColor: "#111", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, alignItems: "center" },
  ratingText: { color: "#fff", fontSize: 12, fontWeight: "bold", marginLeft: 4 },
  
  location: { color: "#666", fontSize: 14, marginBottom: 15 },
  
  priceRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", borderTopWidth: 1, borderTopColor: "#F0F2F5", paddingTop: 15 },
  priceLabel: { fontSize: 12, color: "#888", marginBottom: 2 },
  price: { fontSize: 20, fontWeight: "900", color: "#2196F3" },
  
  button: { backgroundColor: "#2196F3", paddingHorizontal: 20, paddingVertical: 12, borderRadius: 12 },
  btnText: { color: "#fff", fontWeight: "bold", fontSize: 14 }
});