import React from "react";
import { NavigationContainer } from "@react-navigation/native";

import StackNavigator from "./navigation/StackNavigator";

import { AuthProvider } from "./context/AuthContext";
import { WishlistProvider } from "./context/WishlistContext";

export default function App() {
  return (
    <AuthProvider>
      <WishlistProvider>
        <NavigationContainer>
          <StackNavigator />
        </NavigationContainer>
      </WishlistProvider>
    </AuthProvider>
  );
}