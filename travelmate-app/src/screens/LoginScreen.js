// screens/LoginScreen.js
import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform } from "react-native";
import { Ionicons } from '@expo/vector-icons';
import api from "../services/api";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      await api.post("/auth/login", { email, password });
      navigation.navigate("Home");
    } catch (err) {
      alert("Login failed. Check credentials.");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        
        {/* Feature 1 & 2: Premium Header & Subtitle */}
        <View style={styles.headerContainer}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Log in to plan your next real-time adventure.</Text>
        </View>

        {/* Feature 3 & 4: Icon Inputs */}
        <View style={styles.inputContainer}>
          <Ionicons name="mail-outline" size={20} color="#888" style={styles.icon} />
          <TextInput placeholder="Email Address" style={styles.input} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
        </View>

        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed-outline" size={20} color="#888" style={styles.icon} />
          <TextInput placeholder="Password" style={styles.input} secureTextEntry onChangeText={setPassword} />
          <Ionicons name="eye-off-outline" size={20} color="#888" style={styles.iconRight} />
        </View>

        {/* Feature 5: Forgot Password */}
        <TouchableOpacity style={styles.forgotPass}>
          <Text style={styles.forgotText}>Forgot Password?</Text>
        </TouchableOpacity>

        {/* Feature 6: Primary Action */}
        <TouchableOpacity style={styles.button} onPress={login}>
          <Text style={styles.btnText}>Login</Text>
        </TouchableOpacity>

        {/* Feature 7 & 8: Social Login & Signup Link */}
        <View style={styles.dividerContainer}>
          <View style={styles.divider} /><Text style={styles.dividerText}>OR</Text><View style={styles.divider} />
        </View>

        <TouchableOpacity style={styles.socialButton}>
          <Ionicons name="logo-google" size={20} color="#DB4437" />
          <Text style={styles.socialBtnText}>Continue with Google</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.footerLink} onPress={() => navigation.navigate("Signup")}>
          <Text style={styles.footerText}>Don't have an account? <Text style={styles.footerHighlight}>Sign Up</Text></Text>
        </TouchableOpacity>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  container: { flex: 1, padding: 25, justifyContent: "center" },
  headerContainer: { marginBottom: 40 },
  title: { fontSize: 32, fontWeight: "900", color: "#111", marginBottom: 10 },
  subtitle: { fontSize: 16, color: "#666", lineHeight: 24 },
  
  inputContainer: { flexDirection: "row", alignItems: "center", backgroundColor: "#F8F9FA", borderWidth: 1, borderColor: "#EAEAEA", borderRadius: 16, paddingHorizontal: 15, marginBottom: 20, height: 60 },
  icon: { marginRight: 10 },
  iconRight: { marginLeft: 10 },
  input: { flex: 1, fontSize: 16, color: "#333" },
  
  forgotPass: { alignSelf: "flex-end", marginBottom: 30 },
  forgotText: { color: "#2196F3", fontWeight: "600" },
  
  button: { backgroundColor: "#111", padding: 18, borderRadius: 16, shadowColor: "#000", shadowOpacity: 0.2, shadowRadius: 10, elevation: 5 },
  btnText: { color: "white", textAlign: "center", fontWeight: "bold", fontSize: 18 },
  
  dividerContainer: { flexDirection: "row", alignItems: "center", marginVertical: 30 },
  divider: { flex: 1, height: 1, backgroundColor: "#EAEAEA" },
  dividerText: { marginHorizontal: 10, color: "#888", fontWeight: "bold" },
  
  socialButton: { flexDirection: "row", alignItems: "center", justifyContent: "center", backgroundColor: "#fff", borderWidth: 1, borderColor: "#EAEAEA", padding: 16, borderRadius: 16, marginBottom: 30 },
  socialBtnText: { marginLeft: 10, fontSize: 16, fontWeight: "600", color: "#333" },
  
  footerLink: { alignItems: "center" },
  footerText: { color: "#666", fontSize: 15 },
  footerHighlight: { color: "#2196F3", fontWeight: "bold" }
});