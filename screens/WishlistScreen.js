import React, { useContext } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { WishlistContext } from "../context/WishlistContext";

export default function WishlistScreen({ navigation }) {

  const {
    wishlist,
    removeFromWishlist,
  } = useContext(WishlistContext);

  const handleRemove = (item) => {

    Alert.alert(
      "Hapus Wishlist",
      `Hapus ${item.title} dari Wishlist?`,
      [
        {
          text: "Batal",
          style: "cancel",
        },
        {
          text: "Hapus",
          onPress: () => removeFromWishlist(item.id),
        },
      ]
    );

  };

  const renderItem = ({ item }) => (

    <View style={styles.card}>

      <TouchableOpacity
        style={styles.imageContainer}
        onPress={() =>
          navigation.navigate("Detail", {
            product: item,
          })
        }
      >

        <Image
          source={{ uri: item.thumbnail }}
          style={styles.image}
        />

      </TouchableOpacity>

      <View style={styles.info}>

        <Text
          style={styles.title}
          numberOfLines={2}
        >
          {item.title}
        </Text>

        <Text style={styles.category}>
          {item.category}
        </Text>

        <Text style={styles.price}>
          $ {item.price}
        </Text>

        <View style={styles.bottomRow}>

          <View style={styles.ratingBox}>

            <Ionicons
              name="star"
              size={14}
              color="#FFD700"
            />

            <Text style={styles.rating}>
              {item.rating}
            </Text>

          </View>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => handleRemove(item)}
          >

            <Ionicons
              name="trash"
              size={20}
              color="#FFFFFF"
            />

          </TouchableOpacity>

        </View>

      </View>

    </View>

  );

  return (

    <View style={styles.container}>

      <Text style={styles.header}>
        ❤️ Wishlist Saya ({wishlist.length})
      </Text>

      <FlatList
        data={wishlist}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={

          <View style={styles.emptyContainer}>

            <Ionicons
              name="heart-dislike-outline"
              size={80}
              color="#CCCCCC"
            />

            <Text style={styles.emptyTitle}>
              Wishlist Masih Kosong
            </Text>

            <Text style={styles.emptyText}>
              Tambahkan produk favoritmu
            </Text>

          </View>

        }
      />

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    padding: 15,
  },

  header: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#EE4D2D",
    textAlign: "center",
    marginBottom: 20,
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    marginBottom: 15,
    padding: 12,
    elevation: 4,
  },

  imageContainer: {
    justifyContent: "center",
  },

  image: {
    width: 95,
    height: 95,
    borderRadius: 15,
  },

  info: {
    flex: 1,
    marginLeft: 15,
    justifyContent: "space-between",
  },

  title: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#222",
  },

  category: {
    color: "#777",
    marginTop: 5,
    textTransform: "capitalize",
  },

  price: {
    marginTop: 8,
    color: "#EE4D2D",
    fontSize: 22,
    fontWeight: "bold",
  },

  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
  },

  ratingBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF4D9",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },

  rating: {
    marginLeft: 5,
    fontWeight: "bold",
    color: "#444",
  },

  deleteButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#EE4D2D",
    justifyContent: "center",
    alignItems: "center",
  },

  emptyContainer: {
    marginTop: 100,
    alignItems: "center",
  },

  emptyTitle: {
    marginTop: 20,
    fontSize: 22,
    fontWeight: "bold",
    color: "#666",
  },

  emptyText: {
    marginTop: 8,
    fontSize: 16,
    color: "#999",
  },

});