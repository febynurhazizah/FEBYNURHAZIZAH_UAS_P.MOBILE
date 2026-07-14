import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
} from "react-native";

import ProductCard from "../components/ProductCard";
import CustomInput from "../components/CustomInput";
import { getProducts } from "../services/api";

export default function HomeScreen({ navigation }) {

  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    "all",
    "beauty",
    "fragrances",
    "furniture",
    "groceries",
    "smartphones",
    "laptops",
    "mens-shirts",
    "mens-shoes",
    "womens-dresses",
  ];

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [search, selectedCategory, products]);

  const loadProducts = async () => {
    try {
      setLoading(true);

      const data = await getProducts();

      setProducts(data);
      setFilteredProducts(data);

    } catch (error) {

      Alert.alert(
        "Error",
        "Gagal mengambil data produk."
      );

    } finally {
      setLoading(false);
    }
  };

  const filterProducts = () => {

    let result = [...products];

    if (selectedCategory !== "all") {
      result = result.filter(
        item => item.category === selectedCategory
      );
    }

    if (search.trim() !== "") {
      result = result.filter(item =>
        item.title
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    setFilteredProducts(result);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator
          size="large"
          color="#EE4D2D"
        />

        <Text style={{ marginTop: 10 }}>
          Memuat Produk...
        </Text>
      </View>
    );
  }

  return (

    <View style={styles.container}>

      <View style={styles.header}>

        <Text style={styles.title}>
          KampusMarket
        </Text>

        <CustomInput
          placeholder="Cari produk..."
          value={search}
          onChangeText={setSearch}
        />

      </View>

      <Text style={styles.categoryTitle}>
        Kategori
      </Text>

      <FlatList
        horizontal
        data={categories}
        keyExtractor={(item) => item}
        showsHorizontalScrollIndicator={false}
        style={{ maxHeight: 55 }}
        contentContainerStyle={{
          paddingRight: 15,
          alignItems: "center",
        }}
        renderItem={({ item }) => (

          <TouchableOpacity
            style={[
              styles.categoryButton,
              selectedCategory === item &&
              styles.activeCategory,
            ]}
            onPress={() =>
              setSelectedCategory(item)
            }
          >

            <Text
              style={[
                styles.categoryText,
                selectedCategory === item &&
                styles.activeCategoryText,
              ]}
            >
              {item.replace("-", " ")}
            </Text>

          </TouchableOpacity>

        )}
      />

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.productList}
        renderItem={({ item }) => (

          <ProductCard
            product={item}
            onPress={() =>
              navigation.navigate(
                "Detail",
                { product: item }
              )
            }
          />

        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              Produk tidak ditemukan.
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
  },

  header: {
    backgroundColor: "#EE4D2D",
    paddingTop: 18,
    paddingHorizontal: 15,
    paddingBottom: 18,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 15,
  },

  categoryTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginHorizontal: 15,
    marginTop: 20,
    marginBottom: 12,
  },

  categoryButton: {
    backgroundColor: "#EEEEEE",
    minWidth: 95,
    height: 42,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 18,
    marginRight: 10,
  },

  activeCategory: {
    backgroundColor: "#EE4D2D",
  },

  categoryText: {
    color: "#444",
    fontSize: 13,
    fontWeight: "600",
    textTransform: "capitalize",
  },

  activeCategoryText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  productList: {
    paddingHorizontal: 12,
    paddingBottom: 20,
    paddingTop: 10,
  },

  emptyContainer: {
    marginTop: 50,
    alignItems: "center",
  },

  emptyText: {
    fontSize: 16,
    color: "#777",
  },

});