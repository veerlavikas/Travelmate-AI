import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Platform } from "react-native";
import Markdown from 'react-native-markdown-display';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';

export default function ChatBubble({ message, isUser, timestamp = "Just now" }) {
  
  const copyToClipboard = async () => {
    await Clipboard.setStringAsync(message);
    alert("Copied to clipboard!"); 
  };

  return (
    <View style={[styles.container, isUser ? styles.userContainer : styles.aiContainer]}>
      
      {!isUser && (
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>✨</Text>
        </View>
      )}

      <View style={[
        styles.bubble,
        isUser ? styles.userBubble : styles.aiBubble
      ]}>
        
        {isUser ? (
          <Text style={styles.userText}>{message}</Text>
        ) : (
          <Markdown style={markdownStyles}>
            {message}
          </Markdown>
        )}

        <View style={styles.footer}>
          <Text style={[styles.timestamp, isUser ? styles.timestampUser : styles.timestampAI]}>
            {timestamp}
          </Text>
          
          {isUser && <Ionicons name="checkmark-done" size={14} color="#A7D8FF" style={styles.readReceipt} />}
          
          {!isUser && (
            <TouchableOpacity onPress={copyToClipboard} style={styles.copyBtn} hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
              <Ionicons name="copy-outline" size={12} color="#888" />
              <Text style={styles.copyText}>Copy</Text>
            </TouchableOpacity>
          )}
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: "row", marginVertical: 8, maxWidth: "100%" },
  userContainer: { justifyContent: "flex-end", paddingLeft: 50 },
  aiContainer: { justifyContent: "flex-start", paddingRight: 50 },
  
  avatar: { width: 32, height: 32, backgroundColor: "#111", borderRadius: 16, justifyContent: "center", alignItems: "center", marginRight: 8, alignSelf: "flex-end" },
  avatarText: { fontSize: 14 },

  bubble: { padding: 14, borderRadius: 20 },
  
  userBubble: { backgroundColor: "#2196F3", borderBottomRightRadius: 4, shadowColor: "#2196F3", shadowOpacity: 0.2, shadowRadius: 5, elevation: 3 },
  aiBubble: { backgroundColor: "#fff", borderBottomLeftRadius: 4, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 8, elevation: 2, borderWidth: 1, borderColor: "#F0F2F5" },
  
  userText: { color: "#fff", fontSize: 16, lineHeight: 22 },

  footer: { flexDirection: "row", alignItems: "center", justifyContent: "flex-end", marginTop: 8 },
  timestamp: { fontSize: 10, fontWeight: "500" },
  timestampUser: { color: "#A7D8FF", marginRight: 4 },
  timestampAI: { color: "#888", marginRight: 'auto' }, 
  
  readReceipt: { marginLeft: 2 },
  
  copyBtn: { flexDirection: "row", alignItems: "center", backgroundColor: "#F0F2F5", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10 },
  copyText: { fontSize: 10, color: "#888", marginLeft: 4, fontWeight: "600" }
});

const markdownStyles = StyleSheet.create({
  body: { color: "#333", fontSize: 16, lineHeight: 24 },
  strong: { fontWeight: "900", color: "#111" },
  
  heading1: { fontSize: 22, fontWeight: "900", color: "#111", marginTop: 15, marginBottom: 10 },
  heading2: { fontSize: 18, fontWeight: "bold", color: "#2196F3", marginTop: 15, marginBottom: 8 },
  heading3: { fontSize: 16, fontWeight: "bold", color: "#333", marginTop: 10, marginBottom: 5 },
  
  bullet_list: { marginTop: 10, marginBottom: 10 },
  ordered_list: { marginTop: 10, marginBottom: 10 },
  list_item: { marginVertical: 4, flexDirection: "row" },
  bullet_list_icon: { color: "#2196F3", fontSize: 18, marginRight: 5 }, 
  
  blockquote: { borderLeftWidth: 4, borderLeftColor: "#2196F3", backgroundColor: "#F8F9FA", paddingHorizontal: 10, paddingVertical: 8, borderRadius: 4, marginVertical: 10 },
  code_inline: { backgroundColor: "#F0F2F5", color: "#E91E63", paddingHorizontal: 5, borderRadius: 4, fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace' },
  hr: { backgroundColor: "#EAEAEA", height: 1, marginVertical: 15 }
});