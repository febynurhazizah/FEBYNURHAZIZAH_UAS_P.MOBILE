import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

export default function CustomButton({
  title,
  onPress,
  color = "#EE4D2D",
  disabled = false,
  loading = false,
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      disabled={disabled || loading}
      style={[
        styles.button,
        { backgroundColor: color },
        (disabled || loading) && styles.disabled,
      ]}
      onPress={onPress}
    >
      {loading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <Text style={styles.text}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({

  button: {
    height: 55,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",

    marginTop: 20,

    elevation: 5,

    shadowColor: "#EE4D2D",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 5,
  },

  disabled: {
    opacity: 0.7,
  },

  text: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },

});