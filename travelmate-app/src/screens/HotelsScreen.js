// screens/HotelsScreen.js
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity, SafeAreaView, ActivityIndicator } from "react-native";
import { Ionicons } from '@expo/vector-icons';
import api from "../services/api";
import HotelCard from "../components/HotelCard";

export default function HotelsScreen({ route, navigation }) {
  const { city } = route.params;
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // This now expects your Spring Boot endpoint to trigger the Node scraper!
    fetchLiveHotels();
  }, []);

  const fetchLiveHotels = async () => {
    try {
      const res = await api.post("/api/ai/chat", [{ text: `Find hotels in ${city}`, isUser: true }]);
      // Assuming your AI routes the tool call correctly and returns options
      setHotels(res.data.data.options || []); 
    } catch (err) {
      alert("Failed to scrape live hotels.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      
      {/* Feature 1, 2, 3: Header, Context, and Back Nav */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#111" />
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>Stays in {city}</Text>
          <Text style={styles.headerSubtitle}>Live prices • 2 Guests</Text>
        </View>
        <TouchableOpacity style={styles.filterBtn}>
          <Ionicons name="options-outline" size={24} color="#111" />
        </TouchableOpacity>
      </View>

      {/* Feature 4: Contextual Filters */}
      <View style={styles.quickFilters}>
        {['Top Rated', 'Budget', 'Luxury', 'Near Beach'].map(f => (
          <View key={f} style={styles.filterPill}><Text style={styles.filterText}>{f}</Text></View>
        ))}
      </View>

      {/* Feature 5 & 6: Live Data List & Loading State */}
      {loading ? (
        <View style={styles.loaderCenter}><ActivityIndicator size="large" color="#2196F3" /><Text style={{marginTop: 10}}>Scraping live deals...</Text></View>
      ) : (
        <FlatList
          data={hotels}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.listContainer}
          renderItem={({ item }) => (
            <HotelCard 
              hotel={item} 
              onBook={() => navigation.navigate("Booking", { hotel: item })} 
            />
          )}
          ListEmptyComponent={<Text style={styles.emptyText}>No live deals found. Try Happy!</Text>}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F8F9FA" },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 20, backgroundColor: "#fff" },
  backBtn: { padding: 5 },
  headerTitle: { fontSize: 20, fontWeight: "900", color: "#111", textAlign: "center" },
  headerSubtitle: { fontSize: 12, color: "#888", textAlign: "center", marginTop: 2 },
  filterBtn: { padding: 5 },
  
  quickFilters: { flexDirection: "row", paddingHorizontal: 20, paddingVertical: 15, backgroundColor: "#fff" },
  filterPill: { backgroundColor: "#F0F2F5", paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, marginRight: 10 },
  filterText: { color: "#333", fontSize: 13, fontWeight: "600" },

  listContainer: { padding: 20 },
  loaderCenter: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyText: { textAlign: "center", color: "#888", marginTop: 50, fontSize: 16 }
});