// components/products/ProductCard.tsx
import React, { useRef, useEffect } from "react";
import { View, Text, StyleSheet, Image, Animated, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";

type Props = {
  product: {
    id: string;
    name: string;
    price: number;
    description?: string;
    image?: string;
  };
  darkMode: boolean;
};

export default function ProductCard({ product, darkMode }: Props) {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }).start();
  }, []);

  const bgColor = darkMode ? "#1E1E1E" : "#fff";
  const textColor = darkMode ? "#E5E7EB" : "#1F2937";
  const descColor = darkMode ? "#9CA3AF" : "#6B7280";
  const priceBg = darkMode ? "#BB86FC" : "#4F46E5";

  return (
    <Animated.View style={[styles.card, { opacity: fadeAnim, backgroundColor: bgColor }]}>
      <Pressable style={({ pressed }) => [{ transform: [{ scale: pressed ? 0.97 : 1 }] }]}>
        {product.image ? (
          <Image source={{ uri: product.image }} style={styles.image} />
        ) : (
          <View style={[styles.image, styles.placeholder]}>
            <Feather name="image" size={40} color="#9CA3AF" />
          </View>
        )}
        <View style={styles.info}>
          <Text style={[styles.name, { color: textColor }]}>{product.name}</Text>
          <Text style={[styles.description, { color: descColor }]} numberOfLines={2}>
            {product.description || "No description available"}
          </Text>
        </View>
        <View style={[styles.priceBadge, { backgroundColor: priceBg }]}>
          <Text style={styles.priceText}>${product.price.toFixed(2)}</Text>
        </View>
        {product.price < 50 && (
          <View style={styles.tag}>
            <Text style={styles.tagText}>New</Text>
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 16, marginBottom: 16, overflow: "hidden", shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 6, elevation: 5 },
  image: { width: "100%", height: 180, resizeMode: "cover" },
  placeholder: { justifyContent: "center", alignItems: "center", backgroundColor: "#F3F4F6" },
  info: { padding: 12 },
  name: { fontSize: 18, fontWeight: "bold", marginBottom: 4 },
  description: { fontSize: 14 },
  priceBadge: { position: "absolute", top: 12, right: 12, paddingVertical: 4, paddingHorizontal: 10, borderRadius: 12 },
  priceText: { color: "#fff", fontWeight: "bold", fontSize: 14 },
  tag: { position: "absolute", top: 12, left: 12, backgroundColor: "#FBBF24", paddingVertical: 2, paddingHorizontal: 8, borderRadius: 10 },
  tagText: { color: "#fff", fontWeight: "bold", fontSize: 12 },
});
