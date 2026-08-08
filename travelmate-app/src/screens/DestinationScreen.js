import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function DestinationScreen({ route, navigation }) {

  const { destination } = route.params;

  return (

    <View style={styles.container}>

      <Text style={styles.title}>{destination.name}</Text>

      <Text style={styles.desc}>
        Explore the beautiful destination of {destination.name}. 
        Discover hotels, attractions and plan your trip.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Hotels", { city: destination.name })}
      >
        <Text style={styles.btnText}>View Hotels</Text>
      </TouchableOpacity>

    </View>

  );

}

const styles = StyleSheet.create({

container:{
flex:1,
padding:20,
justifyContent:"center"
},

title:{
fontSize:28,
fontWeight:"bold",
marginBottom:10
},

desc:{
fontSize:16,
marginBottom:20
},

button:{
backgroundColor:"#4CAF50",
padding:15,
borderRadius:10
},

btnText:{
color:"#fff",
textAlign:"center",
fontWeight:"bold"
}

});