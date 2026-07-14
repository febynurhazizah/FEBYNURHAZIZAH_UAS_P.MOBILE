import React, { useContext } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";

import CustomButton from "../components/CustomButton";
import { WishlistContext } from "../context/WishlistContext";

export default function DetailScreen({ route, navigation }) {

  const { product } = route.params;

  const {
    addToWishlist,
    removeFromWishlist,
    isWishlist,
  } = useContext(WishlistContext);

  const favorite = isWishlist(product.id);

  const handleWishlist = () => {

    if (favorite) {

      removeFromWishlist(product.id);

      Alert.alert(
        "Wishlist",
        "Produk berhasil dihapus dari Wishlist."
      );

    } else {

      const success = addToWishlist(product);

      if (success) {

        Alert.alert(
          "Wishlist",
          `${product.title} berhasil ditambahkan ke Wishlist.`
        );

      } else {

        Alert.alert(
          "Wishlist",
          "Produk sudah ada di Wishlist."
        );

      }

    }

  };

  return (

    <ScrollView style={styles.container}>

      <Image
        source={{ uri: product.thumbnail }}
        style={styles.image}
      />

      <View style={styles.content}>

        <Text style={styles.title}>
          {product.title}
        </Text>

        <Text style={styles.category}>
          Kategori : {product.category}
        </Text>

        <Text style={styles.price}>
          $ {product.price}
        </Text>

        <Text style={styles.rating}>
          ⭐ {product.rating}
        </Text>

        <Text style={styles.stock}>
          Stok : {product.stock}
        </Text>

        <Text style={styles.descriptionTitle}>
          Deskripsi
        </Text>

        <Text style={styles.description}>
          {product.description}
        </Text>

        <CustomButton
          title={
            favorite
              ? "❤️ Hapus dari Wishlist"
              : "🤍 Tambah ke Wishlist"
          }
          color={
            favorite
              ? "#D32F2F"
              : "#EE4D2D"
          }
          onPress={handleWishlist}
        />

        <CustomButton
          title="Kembali"
          color="#777777"
          onPress={() => navigation.goBack()}
        />

      </View>

    </ScrollView>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },

  image: {
    width: "100%",
    height: 280,
    resizeMode: "cover",
  },

  content: {
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 10,
  },

  category: {
    fontSize: 16,
    color: "#666",
    marginBottom: 8,
  },

  price: {
    fontSize: 26,
    color: "#EE4D2D",
    fontWeight: "bold",
    marginBottom: 8,
  },

  rating: {
    fontSize: 16,
    marginBottom: 8,
  },

  stock: {
    fontSize: 16,
    color: "#2E7D32",
    marginBottom: 20,
  },

  descriptionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },

  description: {
    fontSize: 16,
    color: "#444",
    lineHeight: 24,
    marginBottom: 30,
  },

});