import React, { useContext } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { AuthContext } from "../context/AuthContext";

import LoginScreen from "../screens/LoginScreen";
import DetailScreen from "../screens/DetailScreen";

import BottomTabs from "./BottomTabs";

const Stack = createNativeStackNavigator();

export default function StackNavigator() {

  const { user } = useContext(AuthContext);

  return (
    <Stack.Navigator>

      {user == null ? (

        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{
            headerShown: false,
          }}
        />

      ) : (

        <>
          <Stack.Screen
            name="Main"
            component={BottomTabs}
            options={{
              headerShown: false,
            }}
          />

          <Stack.Screen
            name="Detail"
            component={DetailScreen}
            options={{
              title: "Detail Produk",
            }}
          />
        </>

      )}

    </Stack.Navigator>
  );
}