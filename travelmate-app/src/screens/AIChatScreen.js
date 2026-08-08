import React, { useState } from "react";
import { View, TextInput, TouchableOpacity, Text, FlatList, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform, ActivityIndicator } from "react-native";
import { Ionicons } from '@expo/vector-icons';
import api from "../services/api";
import ChatBubble from "../components/ChatBubble";
import BookingCard from "../components/BookingCard";

export default function AIChatScreen() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim() || isLoading) return; 

    const userMsg = { text: message, isUser: true };
    const updatedChatHistory = [...chat, userMsg];
    
    setChat(updatedChatHistory);
    setMessage("");
    setIsLoading(true);

    try {
      const res = await api.post("/api/ai/chat", updatedChatHistory);
      const aiData = res.data.data; 
      const responseText = aiData?.message || res.data?.message || "Success";
      const aiMsg = { 
        text: responseText, 
        isUser: false, 
        options: aiData?.options 
      };
      setChat(prev => [...prev, aiMsg]);
    } catch (err) {
      setChat(prev => [...prev, { text: "Connection error. Is Happy sleeping?", isUser: false }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Feature 1: Premium Header */}
      <View style={styles.chatHeader}>
        <View style={styles.aiAvatar}><Text style={{fontSize: 20}}>✨</Text></View>
        <View>
          <Text style={styles.aiName}>Happy</Text>
          <Text style={styles.aiStatus}>{isLoading ? "Scraping live data..." : "Online"}</Text>
        </View>
      </View>

      <KeyboardAvoidingView style={styles.keyboardView} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        
        {/* Feature 7: Empty State */}
        {chat.length === 0 && !isLoading && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Ask Happy to plan a budget trip or find live flights!</Text>
          </View>
        )}

        <FlatList
          data={chat}
          keyExtractor={(_, index) => index.toString()}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <View>
              <ChatBubble message={item.text} isUser={item.isUser} />
              
              {/* Feature 3: Inline Cards */}
              {item.options && item.options.length > 0 && (
                <FlatList
                  horizontal
                  data={item.options}
                  keyExtractor={(_, index) => "card-" + index}
                  renderItem={({ item: cardItem }) => <BookingCard item={cardItem} />}
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.cardList}
                />
              )}
            </View>
          )}
        />

        {/* Feature 4 & 6: Smart Input Toolbar */}
        <View style={styles.inputWrapper}>
          <View style={styles.inputContainer}>
            <TextInput
              placeholder="Message Happy..."
              style={styles.input}
              value={message}
              onChangeText={setMessage}
              editable={!isLoading}
              multiline
            />
            <TouchableOpacity style={styles.micBtn}>
              <Ionicons name="mic-outline" size={24} color="#888" />
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity 
            style={[styles.sendBtn, isLoading && { backgroundColor: "#E0E0E0" }]} 
            onPress={sendMessage}
            disabled={isLoading || !message.trim()}
          >
            {isLoading ? <ActivityIndicator color="#fff" size="small" /> : <Ionicons name="send" size={20} color="#fff" style={{marginLeft: 4}} />}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F0F2F5" }, // WhatsApp-like soft background
  chatHeader: { flexDirection: "row", padding: 15, backgroundColor: "#fff", alignItems: "center", borderBottomWidth: 1, borderBottomColor: "#EAEAEA" },
  aiAvatar: { width: 40, height: 40, backgroundColor: "#E8F0FE", borderRadius: 20, justifyContent: "center", alignItems: "center", marginRight: 10 },
  aiName: { fontSize: 18, fontWeight: "bold", color: "#111" },
  aiStatus: { fontSize: 12, color: "#2196F3", fontWeight: "600" },
  
  keyboardView: { flex: 1 },
  listContent: { padding: 15, paddingBottom: 20 },
  cardList: { paddingVertical: 10 },
  
  emptyState: { flex: 1, justifyContent: "center", alignItems: "center", padding: 40 },
  emptyText: { textAlign: "center", color: "#888", fontSize: 16, lineHeight: 24 },

  inputWrapper: { flexDirection: "row", padding: 15, backgroundColor: "#F0F2F5", alignItems: "flex-end" },
  inputContainer: { flex: 1, flexDirection: "row", backgroundColor: "#fff", borderRadius: 25, alignItems: "center", paddingHorizontal: 15, paddingVertical: 8, marginRight: 10, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 5, elevation: 2 },
  input: { flex: 1, maxHeight: 100, fontSize: 16, color: "#333", paddingTop: 8, paddingBottom: 8 },
  micBtn: { padding: 5 },
  
  sendBtn: { width: 50, height: 50, backgroundColor: "#2196F3", borderRadius: 25, justifyContent: "center", alignItems: "center", shadowColor: "#2196F3", shadowOpacity: 0.3, shadowRadius: 8, elevation: 4 },
});