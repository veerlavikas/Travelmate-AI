import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Platform, Image } from "react-native";
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import api from "../services/api";

export default function BookingScreen({ route, navigation }) {
  const { hotel } = route.params;

  // Real Date Objects for the calendar
  const [checkIn, setCheckIn] = useState(new Date());
  const [checkOut, setCheckOut] = useState(new Date(new Date().setDate(new Date().getDate() + 1))); // Defaults to tomorrow
  
  // Visibility toggles for the pickers
  const [showInPicker, setShowInPicker] = useState(false);
  const [showOutPicker, setShowOutPicker] = useState(false);
  const [loading, setLoading] = useState(false);

  // Helper to format Date to YYYY-MM-DD for your Spring Boot backend
  const formatDate = (date) => date.toISOString().split('T')[0];

  // Calculate dynamic total price based on nights
  const getNights = () => {
    const diffTime = Math.abs(checkOut - checkIn);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  // Ensure price is treated as a number (stripping any "₹" or "/night" text if it came from the scraper)
  const numericPrice = parseInt(String(hotel.price).replace(/[^0-9]/g, ''), 10) || 0;
  const totalPrice = numericPrice * getNights();

  const handleCheckIn = (event, selectedDate) => {
    setShowInPicker(Platform.OS === 'ios');
    if (selectedDate) setCheckIn(selectedDate);
  };

  const handleCheckOut = (event, selectedDate) => {
    setShowOutPicker(Platform.OS === 'ios');
    if (selectedDate) setCheckOut(selectedDate);
  };

  const bookHotel = async () => {
    setLoading(true);
    try {
      const bookingData = {
        hotelId: hotel.id || "123", // Fallback if scraping didn't grab an ID
        checkInDate: formatDate(checkIn),
        checkOutDate: formatDate(checkOut),
        totalPrice: totalPrice
      };

      await api.post("/booking", bookingData);
      alert(`Success! Packed your bags for ${hotel.name || "your trip"}!`);
      navigation.navigate("Home");
    } catch (err) {
      alert("Booking failed. Is your Spring Boot backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        
        {/* Premium Header */}
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#111" />
        </TouchableOpacity>
        <Text style={styles.title}>Confirm Booking</Text>

        {/* Hotel Summary Card */}
        <View style={styles.summaryCard}>
          <Image source={{ uri: hotel.imageUrl || "https://images.unsplash.com/photo-1566073771259-6a8506099945" }} style={styles.hotelImg} />
          <View style={styles.summaryInfo}>
            <Text style={styles.hotelName} numberOfLines={2}>{hotel.title || hotel.name}</Text>
            <Text style={styles.hotelCity}><Ionicons name="location" size={12}/> {hotel.city || "Prime Location"}</Text>
            <Text style={styles.hotelPrice}>₹{numericPrice} <Text style={styles.perNight}>/ night</Text></Text>
          </View>
        </View>

        {/* Calendar Selection Rows */}
        <Text style={styles.sectionLabel}>Select Dates</Text>
        
        <View style={styles.dateRow}>
          <TouchableOpacity style={styles.dateBox} onPress={() => setShowInPicker(true)}>
            <Text style={styles.dateLabel}>Check-in</Text>
            <View style={styles.dateValueRow}>
              <Ionicons name="calendar-outline" size={20} color="#2196F3" />
              <Text style={styles.dateValue}>{checkIn.toLocaleDateString()}</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.dateBox} onPress={() => setShowOutPicker(true)}>
            <Text style={styles.dateLabel}>Check-out</Text>
            <View style={styles.dateValueRow}>
              <Ionicons name="calendar-outline" size={20} color="#2196F3" />
              <Text style={styles.dateValue}>{checkOut.toLocaleDateString()}</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Native Pickers (Hidden until clicked) */}
        {showInPicker && (
          <DateTimePicker value={checkIn} mode="date" display="default" minimumDate={new Date()} onChange={handleCheckIn} />
        )}
        {showOutPicker && (
          <DateTimePicker value={checkOut} mode="date" display="default" minimumDate={checkIn} onChange={handleCheckOut} />
        )}

        {/* Price Breakdown */}
        <View style={styles.priceBreakdown}>
          <View style={styles.priceRow}>
            <Text style={styles.priceText}>₹{numericPrice} x {getNights()} nights</Text>
            <Text style={styles.priceText}>₹{totalPrice}</Text>
          </View>
          <View style={[styles.priceRow, styles.totalRow]}>
            <Text style={styles.totalText}>Total (INR)</Text>
            <Text style={styles.totalAmount}>₹{totalPrice}</Text>
          </View>
        </View>

        {/* Action Button */}
        <TouchableOpacity style={styles.button} onPress={bookHotel} disabled={loading}>
          <Text style={styles.btnText}>{loading ? "Processing..." : `Pay ₹${totalPrice}`}</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F8F9FA" },
  container: { flex: 1, padding: 20 },
  
  backBtn: { marginBottom: 15 },
  title: { fontSize: 28, fontWeight: "900", color: "#111", marginBottom: 20 },
  
  summaryCard: { flexDirection: "row", backgroundColor: "#fff", borderRadius: 16, padding: 10, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 10, elevation: 3, marginBottom: 30 },
  hotelImg: { width: 80, height: 80, borderRadius: 12 },
  summaryInfo: { flex: 1, marginLeft: 15, justifyContent: "center" },
  hotelName: { fontSize: 16, fontWeight: "bold", color: "#333", marginBottom: 4 },
  hotelCity: { fontSize: 12, color: "#888", marginBottom: 8 },
  hotelPrice: { fontSize: 16, fontWeight: "900", color: "#2196F3" },
  perNight: { fontSize: 12, color: "#888", fontWeight: "normal" },

  sectionLabel: { fontSize: 18, fontWeight: "bold", color: "#111", marginBottom: 15 },
  
  dateRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 30 },
  dateBox: { flex: 0.48, backgroundColor: "#fff", padding: 15, borderRadius: 16, borderWidth: 1, borderColor: "#EAEAEA", shadowColor: "#000", shadowOpacity: 0.02, shadowRadius: 5, elevation: 2 },
  dateLabel: { fontSize: 12, color: "#888", marginBottom: 8, fontWeight: "600", textTransform: "uppercase" },
  dateValueRow: { flexDirection: "row", alignItems: "center" },
  dateValue: { fontSize: 16, fontWeight: "bold", color: "#333", marginLeft: 8 },

  priceBreakdown: { backgroundColor: "#fff", borderRadius: 16, padding: 20, marginBottom: 30, borderWidth: 1, borderColor: "#EAEAEA" },
  priceRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 10 },
  priceText: { fontSize: 15, color: "#666" },
  totalRow: { borderTopWidth: 1, borderTopColor: "#EAEAEA", paddingTop: 15, marginTop: 5, marginBottom: 0 },
  totalText: { fontSize: 16, fontWeight: "bold", color: "#111" },
  totalAmount: { fontSize: 20, fontWeight: "900", color: "#111" },

  button: { backgroundColor: "#111", padding: 18, borderRadius: 16, shadowColor: "#000", shadowOpacity: 0.2, shadowRadius: 10, elevation: 5 },
  btnText: { color: "#fff", textAlign: "center", fontWeight: "bold", fontSize: 18 }
});