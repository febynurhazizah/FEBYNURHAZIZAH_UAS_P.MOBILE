import React, { useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Alert,
  StatusBar,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import CustomButton from "../components/CustomButton";
import { AuthContext } from "../context/AuthContext";

export default function ProfileScreen() {

  const { user, signOut } = useContext(AuthContext);

  const logout = () => {
    Alert.alert(
      "Logout",
      "Apakah Anda yakin ingin keluar?",
      [
        {
          text: "Batal",
          style: "cancel",
        },
        {
          text: "Logout",
          onPress: signOut,
        },
      ]
    );
  };

  return (
    <View style={styles.container}>

      <StatusBar
        backgroundColor="#EE4D2D"
        barStyle="light-content"
      />

      {/* Header */}

      <View style={styles.header}>

        <Image
          source={{
            uri: "https://i.pravatar.cc/300",
          }}
          style={styles.avatar}
        />

        <Text style={styles.name}>
          {user?.name}
        </Text>

        <Text style={styles.email}>
          {user?.email}
        </Text>

      </View>

      {/* Card */}

      <View style={styles.card}>

        <View style={styles.row}>

          <Ionicons
            name="school"
            size={24}
            color="#EE4D2D"
          />

          <View style={styles.textBox}>

            <Text style={styles.label}>
              Status
            </Text>

            <Text style={styles.value}>
              Mahasiswa
            </Text>

          </View>

        </View>

        <View style={styles.divider} />

        <View style={styles.row}>

          <Ionicons
            name="phone-portrait"
            size={24}
            color="#EE4D2D"
          />

          <View style={styles.textBox}>

            <Text style={styles.label}>
              Aplikasi
            </Text>

            <Text style={styles.value}>
              KampusMarket v1.0
            </Text>

          </View>

        </View>

        <View style={styles.divider} />

        <View style={styles.row}>

          <Ionicons
            name="mail"
            size={24}
            color="#EE4D2D"
          />

          <View style={styles.textBox}>

            <Text style={styles.label}>
              Email
            </Text>

            <Text style={styles.value}>
              {user?.email}
            </Text>

          </View>

        </View>

      </View>

      <View style={{ width: "90%" }}>
        <CustomButton
          title="Logout"
          color="#EE4D2D"
          onPress={logout}
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F6F6F6",
    alignItems: "center",
  },

  header: {
    width: "100%",
    backgroundColor: "#EE4D2D",
    height: 280,
    justifyContent: "center",
    alignItems: "center",
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: "#FFFFFF",
    marginBottom: 15,
  },

  name: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "bold",
  },

  email: {
    color: "#FFF2EE",
    fontSize: 16,
    marginTop: 5,
  },

  card: {
    width: "90%",
    backgroundColor: "#FFFFFF",
    marginTop: -40,
    borderRadius: 20,
    padding: 20,
    elevation: 5,
    marginBottom: 30,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },

  textBox: {
    marginLeft: 15,
  },

  label: {
    color: "#888",
    fontSize: 14,
  },

  value: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginTop: 3,
  },

  divider: {
    height: 1,
    backgroundColor: "#EEEEEE",
    marginVertical: 8,
  },

});