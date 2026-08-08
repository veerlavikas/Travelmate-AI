import React, { useState } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, SafeAreaView, ScrollView } from "react-native";
import { Ionicons, MaterialIcons } from '@expo/vector-icons'; // Make sure to npm install @expo/vector-icons

export default function HomeScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState("Hotels");

  // These will eventually be fetched live via your Node.js Playwright scraper
  const liveTrending = [
    { id: "1", name: "Goa", price: "Live ₹", image: "🏖️" },
    { id: "2", name: "Manali", price: "Live ₹", image: "🏔️" },
    { id: "3", name: "Jaipur", price: "Live ₹", image: "🏰" },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* Feature 1 & 7: Premium Header with Greeting and Profile */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good Morning, Vicky</Text>
            <Text style={styles.subGreeting}>Where are we going next?</Text>
          </View>
          <TouchableOpacity style={styles.profileAvatar}>
            <Text style={styles.avatarText}>V</Text>
          </TouchableOpacity>
        </View>

        {/* Feature 2: Live Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#888" style={styles.searchIcon} />
          <TextInput 
            placeholder="Search Arambol, Paris, Chikmagalur..." 
            style={styles.searchInput}
            placeholderTextColor="#888"
          />
        </View>

        {/* Feature 3: Scrollable Category Filters */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
          {["Hotels", "Flights", "Trains", "Buses", "Cabs"].map((tab) => (
            <TouchableOpacity 
              key={tab} 
              style={[styles.filterPill, activeTab === tab && styles.filterPillActive]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.filterText, activeTab === tab && styles.filterTextActive]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Feature 4: Trending Destinations (Horizontal Real Data) */}
        <Text style={styles.sectionTitle}>Trending Live</Text>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={liveTrending}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingLeft: 20 }}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={styles.trendingCard}
              onPress={() => navigation.navigate("Hotels", { city: item.name })}
            >
              <View style={styles.cardImagePlaceholder}>
                <Text style={{ fontSize: 40 }}>{item.image}</Text>
              </View>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.cardSubtitle}>Tap for live prices</Text>
            </TouchableOpacity>
          )}
        />
        
        <View style={{ height: 100 }} /> {/* Bottom padding for FAB */}
      </ScrollView>

      {/* Feature 5: Floating AI Action Button (FAB) */}
      <TouchableOpacity 
        style={styles.fab}
        onPress={() => navigation.navigate("AIChat")}
      >
        <Ionicons name="sparkles" size={24} color="#fff" />
        <Text style={styles.fabText}>Plan with Happy</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F9FA" },
  header: { flexDirection: "row", justifyContent: "space-between", padding: 20, alignItems: "center" },
  greeting: { fontSize: 14, color: "#666", fontWeight: "600" },
  subGreeting: { fontSize: 24, fontWeight: "bold", color: "#111", marginTop: 4 },
  profileAvatar: { width: 45, height: 45, backgroundColor: "#111", borderRadius: 25, justifyContent: "center", alignItems: "center" },
  avatarText: { color: "#fff", fontWeight: "bold", fontSize: 18 },
  
  searchContainer: { flexDirection: "row", backgroundColor: "#fff", marginHorizontal: 20, borderRadius: 16, padding: 15, alignItems: "center", shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 10, elevation: 3 },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 16, color: "#333" },

  filterScroll: { paddingHorizontal: 20, marginVertical: 20 },
  filterPill: { backgroundColor: "#fff", paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20, marginRight: 10, borderWidth: 1, borderColor: "#E0E0E0" },
  filterPillActive: { backgroundColor: "#111", borderColor: "#111" },
  filterText: { color: "#666", fontWeight: "600" },
  filterTextActive: { color: "#fff" },

  sectionTitle: { fontSize: 20, fontWeight: "bold", marginLeft: 20, marginBottom: 15, color: "#111" },
  
  trendingCard: { backgroundColor: "#fff", width: 160, borderRadius: 20, padding: 10, marginRight: 15, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 10, elevation: 3 },
  cardImagePlaceholder: { backgroundColor: "#F0F0F0", height: 120, borderRadius: 15, justifyContent: "center", alignItems: "center", marginBottom: 10 },
  cardTitle: { fontSize: 18, fontWeight: "bold", color: "#333" },
  cardSubtitle: { fontSize: 12, color: "#888", marginTop: 4 },

  fab: { position: "absolute", bottom: 30, right: 20, backgroundColor: "#2196F3", flexDirection: "row", alignItems: "center", paddingVertical: 15, paddingHorizontal: 25, borderRadius: 30, shadowColor: "#2196F3", shadowOpacity: 0.4, shadowRadius: 10, elevation: 6 },
  fabText: { color: "#fff", fontWeight: "bold", fontSize: 16, marginLeft: 8 }
});