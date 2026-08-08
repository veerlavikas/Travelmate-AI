import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "../screens/LoginScreen";
import SignupScreen from "../screens/SignupScreen";
import HomeScreen from "../screens/HomeScreen";
import HotelsScreen from "../screens/HotelsScreen";
import BookingScreen from "../screens/BookingScreen";
import TripPlannerScreen from "../screens/TripPlannerScreen";
import AIChatScreen from "../screens/AIChatScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Hotels" component={HotelsScreen} />
        <Stack.Screen name="Booking" component={BookingScreen} />
        <Stack.Screen name="TripPlanner" component={TripPlannerScreen} />
        <Stack.Screen name="AIChat" component={AIChatScreen} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}