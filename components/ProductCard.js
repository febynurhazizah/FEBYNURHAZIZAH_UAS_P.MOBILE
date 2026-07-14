import React, { useContext } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { WishlistContext } from "../context/WishlistContext";

export default function ProductCard({ product, onPress }) {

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
        "Produk dihapus dari Wishlist."
      );

    } else {

      const success = addToWishlist(product);

      if (success) {

        Alert.alert(
          "Wishlist",
          "Produk berhasil ditambahkan."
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

    <TouchableOpacity
      activeOpacity={0.9}
      style={styles.card}
      onPress={onPress}
    >

      <Image
        source={{ uri: product.thumbnail }}
        style={styles.image}
      />

      <TouchableOpacity
        style={styles.favorite}
        onPress={handleWishlist}
      >

        <Ionicons
          name={
            favorite
              ? "heart"
              : "heart-outline"
          }
          size={22}
          color="#EE4D2D"
        />

      </TouchableOpacity>

      <View style={styles.info}>

        <Text
          style={styles.title}
          numberOfLines={2}
        >
          {product.title}
        </Text>

        <View style={styles.categoryContainer}>

          <Text style={styles.category}>
            {product.category}
          </Text>

        </View>

        <View style={styles.bottomRow}>

          <Text style={styles.price}>
            $ {product.price}
          </Text>

          <View style={styles.ratingBox}>

            <Ionicons
              name="star"
              size={14}
              color="#FFD700"
            />

            <Text style={styles.rating}>
              {product.rating}
            </Text>

          </View>

        </View>

      </View>

    </TouchableOpacity>

  );

}

const styles = StyleSheet.create({

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    marginVertical: 10,
    overflow: "hidden",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.15,
    shadowRadius: 5,
  },

  image: {
    width: "100%",
    height: 190,
    resizeMode: "cover",
  },

  favorite: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },

  info: {
    padding: 15,
  },

  title: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#222",
    minHeight: 45,
  },

  categoryContainer: {
    alignSelf: "flex-start",
    marginTop: 10,
    backgroundColor: "#FFF2EE",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },

  category: {
    color: "#EE4D2D",
    fontSize: 12,
    fontWeight: "600",
    textTransform: "capitalize",
  },

  bottomRow: {
    marginTop: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  price: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#EE4D2D",
  },

  ratingBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF7D6",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },

  rating: {
    marginLeft: 4,
    fontWeight: "bold",
    color: "#444",
  },

});