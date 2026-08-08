import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function DestinationCard({ destination, onPress }) {

  return(

    <TouchableOpacity style={styles.card} onPress={onPress}>

      <Text style={styles.name}>{destination.name}</Text>

      <Text>{destination.location}</Text>

    </TouchableOpacity>

  );

}

const styles = StyleSheet.create({

card:{
backgroundColor:"#e8f5e9",
padding:20,
borderRadius:10,
marginBottom:10
},

name:{
fontSize:18,
fontWeight:"bold"
}

});