// screens/TripPlannerScreen.js
import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from "react-native";
import { Ionicons } from '@expo/vector-icons';
import api from "../services/api";

export default function TripPlannerScreen({ navigation }) {
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState("");
  const [budget, setBudget] = useState("");
  const [travelers, setTravelers] = useState("2");

  const triggerAIPlan = () => {
    // Navigate to Chat and auto-send this context to Happy
    navigation.navigate("AIChat", { 
      initialPrompt: `Plan a ${days}-day trip to ${destination} for ${travelers} people with a budget of ${budget}. Give me the full itinerary at once.` 
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        <View style={styles.header}>
          <Text style={styles.title}>Craft Your Journey</Text>
          <Text style={styles.subtitle}>Let our AI build the perfect itinerary based on real-time data.</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Where to?</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="map-outline" size={20} color="#888" style={styles.icon}/>
            <TextInput placeholder="e.g., Bali, Paris, Goa" style={styles.input} onChangeText={setDestination} />
          </View>

          <View style={styles.row}>
            <View style={{flex: 1, marginRight: 10}}>
              <Text style={styles.label}>Duration</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="calendar-outline" size={20} color="#888" style={styles.icon}/>
                <TextInput placeholder="Days" keyboardType="numeric" style={styles.input} onChangeText={setDays} />
              </View>
            </View>
            
            <View style={{flex: 1}}>
              <Text style={styles.label}>Travelers</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="people-outline" size={20} color="#888" style={styles.icon}/>
                <TextInput value={travelers} keyboardType="numeric" style={styles.input} onChangeText={setTravelers} />
              </View>
            </View>
          </View>

          <Text style={styles.label}>Total Budget (₹)</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="wallet-outline" size={20} color="#888" style={styles.icon}/>
            <TextInput placeholder="e.g., 50000" keyboardType="numeric" style={styles.input} onChangeText={setBudget} />
          </View>
        </View>

        <TouchableOpacity style={styles.button} onPress={triggerAIPlan}>
          <Ionicons name="sparkles" size={20} color="#fff" style={{marginRight: 8}}/>
          <Text style={styles.btnText}>Generate AI Itinerary</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F8F9FA" },
  container: { flex: 1, padding: 20 },
  header: { marginTop: 20, marginBottom: 30 },
  title: { fontSize: 32, fontWeight: "900", color: "#111", marginBottom: 8 },
  subtitle: { fontSize: 16, color: "#666", lineHeight: 24 },
  
  card: { backgroundColor: "#fff", padding: 20, borderRadius: 24, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 15, elevation: 4, marginBottom: 30 },
  label: { fontSize: 14, fontWeight: "bold", color: "#111", marginBottom: 8, marginTop: 10 },
  row: { flexDirection: "row", justifyContent: "space-between" },
  
  inputContainer: { flexDirection: "row", alignItems: "center", backgroundColor: "#F8F9FA", borderWidth: 1, borderColor: "#EAEAEA", borderRadius: 16, paddingHorizontal: 15, height: 55, marginBottom: 10 },
  icon: { marginRight: 10 },
  input: { flex: 1, fontSize: 16, color: "#333" },

  button: { flexDirection: "row", backgroundColor: "#111", padding: 18, borderRadius: 16, justifyContent: "center", alignItems: "center", shadowColor: "#000", shadowOpacity: 0.2, shadowRadius: 10, elevation: 5 },
  btnText: { color: "#fff", textAlign: "center", fontWeight: "bold", fontSize: 18 }
});