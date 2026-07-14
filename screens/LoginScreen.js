import React, { useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  Alert,
  ScrollView,
  Image,
  StatusBar,
} from "react-native";

import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";

import { loginUser } from "../services/api";
import { AuthContext } from "../context/AuthContext";

export default function LoginScreen() {

  const { signIn } = useContext(AuthContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const validateForm = () => {

    if (!name.trim()) {
      Alert.alert("Error", "Nama tidak boleh kosong");
      return false;
    }

    const emailRegex = /\S+@\S+\.\S+/;

    if (!emailRegex.test(email)) {
      Alert.alert("Error", "Format email tidak valid");
      return false;
    }

    if (password.length < 6) {
      Alert.alert("Error", "Password minimal 6 karakter");
      return false;
    }

    return true;
  };

  const handleLogin = async () => {

    if (!validateForm()) return;

    try {

      setLoading(true);

      const user = await loginUser(name, password);

      signIn({
        name: user.firstName + " " + user.lastName,
        email: email,
        token: user.accessToken,
      });

    } catch (error) {

      Alert.alert(
        "Login Gagal",
        "Username atau Password salah.\n\nGunakan akun berikut:\n\nUsername : emilys\nPassword : emilyspass"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <>
      <StatusBar
        backgroundColor="#EE4D2D"
        barStyle="light-content"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >

        {/* Header */}

        <View style={styles.header}>

          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/3081/3081986.png",
            }}
            style={styles.logo}
          />

          <Text style={styles.title}>
            KampusMarket
          </Text>

          <Text style={styles.subtitle}>
            Marketplace Jual Beli Barang Bekas Mahasiswa
          </Text>

        </View>

        {/* Login Card */}

        <View style={styles.card}>

          <Text style={styles.loginTitle}>
            Selamat Datang 👋
          </Text>

          <Text style={styles.loginSubtitle}>
            Login untuk mulai berbelanja
          </Text>

          <CustomInput
            placeholder="Username"
            value={name}
            onChangeText={setName}
          />

          <CustomInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />

          <CustomInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <CustomButton
            title="LOGIN"
            loading={loading}
            onPress={handleLogin}
          />

        </View>

        {/* Demo Account */}

        <View style={styles.demoCard}>

          <Text style={styles.demoTitle}>
            📌 Demo Account
          </Text>

          <Text style={styles.demoText}>
            Username : emilys
          </Text>

          <Text style={styles.demoText}>
            Password : emilyspass
          </Text>

        </View>

      </ScrollView>

    </>

  );

}

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    backgroundColor: "#F5F5F5",
    paddingBottom: 40,
  },

  header: {
    height: 300,
    backgroundColor: "#EE4D2D",
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    elevation: 8,
  },

  logo: {
    width: 90,
    height: 90,
    marginBottom: 15,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#FFFFFF",
    fontSize: 16,
    textAlign: "center",
    marginTop: 8,
  },

  card: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginTop: -50,
    borderRadius: 20,
    padding: 20,
    elevation: 6,
  },

  loginTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#222",
  },

  loginSubtitle: {
    color: "#777",
    marginBottom: 20,
    marginTop: 5,
  },

  demoCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 18,
    padding: 20,
    elevation: 3,
  },

  demoTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#EE4D2D",
    marginBottom: 10,
  },

  demoText: {
    fontSize: 16,
    marginTop: 5,
    color: "#444",
  },

  aboutCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 40,
    borderRadius: 18,
    padding: 20,
    elevation: 3,
  },

  aboutTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#EE4D2D",
    marginBottom: 12,
  },

  aboutText: {
    color: "#555",
    lineHeight: 24,
    fontSize: 15,
  },

  version: {
    marginTop: 20,
    textAlign: "right",
    color: "#999",
    fontWeight: "600",
  },

});