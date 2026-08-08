import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import api from "../services/api";

export default function SignupScreen({ navigation }) {

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [phone,setPhone] = useState("");

  const register = async () => {

    try{

      await api.post("/auth/register",{
        name,
        email,
        password,
        phone
      });

      alert("Registration successful");

      navigation.navigate("Login");

    }catch(error){

      alert("Registration failed");

    }

  };

  return(

    <View style={styles.container}>

      <Text style={styles.title}>Create Account</Text>

      <TextInput
        placeholder="Name"
        style={styles.input}
        onChangeText={setName}
      />

      <TextInput
        placeholder="Email"
        style={styles.input}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        onChangeText={setPassword}
      />

      <TextInput
        placeholder="Phone"
        style={styles.input}
        onChangeText={setPhone}
      />

      <TouchableOpacity style={styles.button} onPress={register}>
        <Text style={styles.btnText}>Register</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={()=>navigation.navigate("Login")}>
        <Text style={{marginTop:20}}>Already have an account? Login</Text>
      </TouchableOpacity>

    </View>

  );

}

const styles = StyleSheet.create({

container:{
flex:1,
justifyContent:"center",
padding:20
},

title:{
fontSize:28,
fontWeight:"bold",
marginBottom:25,
textAlign:"center"
},

input:{
borderWidth:1,
borderColor:"#ccc",
padding:12,
marginBottom:15,
borderRadius:8
},

button:{
backgroundColor:"#2196F3",
padding:15,
borderRadius:8
},

btnText:{
color:"#fff",
textAlign:"center",
fontWeight:"bold"
}

});