// app/(tabs)/home.tsx
import React, { useEffect, useRef, useState, memo } from "react";
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  StyleSheet,
  Pressable,
  Animated,
  Easing,
} from "react-native";
import { useRouter } from "expo-router";
import { useSelector } from "react-redux";
import ProductCard from "../../components/products/ProductCard";
import { Feather } from "@expo/vector-icons";

const BANNER_MESSAGES = [
  "Welcome to MyShop! 🎉",
  "Trending products 🔥",
  "New arrivals just in 🆕",
];

// Memoized ProductCard
const MemoProductCard = memo(ProductCard);

// Separate Banner Component
const Banner = memo(({ darkMode }: { darkMode: boolean }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(-20)).current;
  const [messageIndex, setMessageIndex] = useState(0);

  const colors = {
    bannerBackground: darkMode ? "#2A2A2A" : "#FFEDD5",
    bannerText: darkMode ? "#BB86FC" : "#B45309",
  };

  const animateBanner = () => {
    fadeAnim.setValue(0);
    slideAnim.setValue(-20);
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1000,
        easing: Easing.out(Easing.exp),
        useNativeDriver: true,
      }),
    ]).start(() => {
      setTimeout(() => {
        Animated.parallel([
          Animated.timing(fadeAnim, { toValue: 0, duration: 800, useNativeDriver: true }),
          Animated.timing(slideAnim, { toValue: -20, duration: 800, useNativeDriver: true }),
        ]).start(() => setMessageIndex((prev) => (prev + 1) % BANNER_MESSAGES.length));
      }, 2500);
    });
  };

  useEffect(() => {
    animateBanner();
  }, [messageIndex]);

  return (
    <Animated.View
      style={[
        styles.banner,
        { backgroundColor: colors.bannerBackground, opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
      ]}
    >
      <Text style={[styles.bannerText, { color: colors.bannerText }]}>
        {BANNER_MESSAGES[messageIndex]}
      </Text>
    </Animated.View>
  );
});

export default function HomeScreen() {
  const router = useRouter();
  const products = useSelector((state: any) => state.products.items);
  const [darkMode, setDarkMode] = useState(false);

  const colors = {
    background: darkMode ? "#121212" : "#FFF8F5",
    text: darkMode ? "#E5E7EB" : "#1F2937",
    accent: darkMode ? "#BB86FC" : "#FF6F61",
    headerBackground: darkMode ? "#1F1F1F" : "#4F46E5",
    fab: darkMode ? "#BB86FC" : "#FF6F61",
  };

  // Memoized Header
  const renderHeader = () => (
    <View>
      <Banner darkMode={darkMode} />

      <View style={styles.activeBar}>
        <Text style={[styles.activeText, { color: colors.text }]}>Products</Text>
        <View style={[styles.underline, { backgroundColor: colors.accent }]} />
      </View>

      {/* New Arrivals */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>New Arrivals</Text>
          <Feather name="arrow-right" size={20} color={colors.accent} />
        </View>
        <FlatList
          data={products.slice(-5)}
          horizontal
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={{ width: 250 }}>
              <MemoProductCard product={item} darkMode={darkMode} />
            </View>
          )}
          showsHorizontalScrollIndicator={false}
          snapToInterval={262} // card width (250) + spacing (12)
          decelerationRate="fast"
          contentContainerStyle={{ paddingHorizontal: 8 }}
          ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
        />
      </View>

      {/* Trending Now */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Trending Now</Text>
          <Feather name="arrow-right" size={20} color={colors.accent} />
        </View>
        <FlatList
          data={products.slice(-5)}
          horizontal
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={{ width: 250 }}>
              <MemoProductCard product={item} darkMode={darkMode} />
            </View>
          )}
          showsHorizontalScrollIndicator={false}
          snapToInterval={262} // card width (250) + spacing (12)
          decelerationRate="fast"
          contentContainerStyle={{ paddingHorizontal: 8 }}
          ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
        />

      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.headerBackground }]}>
        <Text style={[styles.logo, { color: darkMode ? "#BB86FC" : "#fff" }]}>🛍️ MyShop</Text>
        <Pressable onPress={() => setDarkMode(!darkMode)}>
          <Feather name={darkMode ? "sun" : "moon"} size={28} color={darkMode ? "#FFD700" : "#fff"} />
        </Pressable>
      </View>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        renderItem={({ item }) => <MemoProductCard product={item} darkMode={darkMode} />}
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      />

      <Pressable
        style={({ pressed }) => [
          styles.fab,
          { backgroundColor: colors.fab },
          pressed && { transform: [{ scale: 0.9 }] },
        ]}
        onPress={() => router.push("/(tabs)/add-product")}
      >
        <Feather name="plus" size={32} color="#fff" />
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 20,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 16,
  },
  logo: { fontSize: 28, fontWeight: "bold" },
  banner: {
    padding: 18,
    borderRadius: 16,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  bannerText: { fontSize: 20, fontWeight: "bold" },
  activeBar: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  activeText: { fontSize: 18, fontWeight: "bold", marginRight: 10 },
  underline: { width: 50, height: 4, borderRadius: 2 },
  section: { marginBottom: 20 },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  sectionTitle: { fontSize: 20, fontWeight: "bold" },
  fab: {
    position: "absolute",
    bottom: 20,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 8,
  },
});