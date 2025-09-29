// app/(tabs)/add-product.tsx
import "react-native-get-random-values";
import { useState, useRef, useEffect } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Image,
  Animated,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import * as Notifications from "expo-notifications";
import { useDispatch, useSelector } from "react-redux";
import { addProduct } from "../../features/productSlice";
import { Feather } from "@expo/vector-icons";


Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowAlert: false, // optional, deprecated
    shouldShowList: true,   // optional
  }),
});


export default function AddProductScreen() {
  const dispatch = useDispatch();
  const products = useSelector((state: any) => state.products.items);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  const colors = {
    background: darkMode ? "#121212" : "#FFF8F5",
    inputBackground: darkMode ? "#1E1E1E" : "#fff",
    inputText: darkMode ? "#E5E7EB" : "#1F2937",
    placeholderText: darkMode ? "#9CA3AF" : "#6B7280",
    button: darkMode ? "#BB86FC" : "#4F46E5",
    buttonText: "#fff",
    label: darkMode ? "#E5E7EB" : "#1F2937",
    imagePicker: darkMode ? "#2A2A2A" : "#E6ECFF",
    border: darkMode ? "#333" : "#A3BFFA",
  };

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 700, useNativeDriver: true }).start();
  }, []);

  // Function to request notification permissions and send a notification
  const notifyLimitReached = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status === "granted") {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: "Product Limit Reached",
          body: "You can only add up to 5 products",
        },
        trigger: null, // immediate notification
      });
    } else {
      // fallback to alert if permissions not granted
      Alert.alert("Limit reached", "You can only add up to 5 products");
    }
  };

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.5,
    });
    if (!result.canceled) setImage(result.assets[0].uri);
  };

  const handleSave = () => {
    if (!name || !price) {
      Alert.alert("Error", "Please enter name and price");
      return;
    }

    if (products.length >= 5) {
      notifyLimitReached(); // use notification instead of alert
      return;
    }

    setLoading(true);
    setTimeout(() => {
      dispatch(
        addProduct({
          name,
          price: parseFloat(price),
          description,
          image: image || undefined,
        })
      );
      setLoading(false);
      Alert.alert("Success", "Product added!");
      setName("");
      setPrice("");
      setDescription("");
      setImage(null);
    }, 800);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <Animated.View style={{ opacity: fadeAnim }}>
            <View style={styles.header}>
              <Text style={[styles.logo, { color: darkMode ? "#BB86FC" : "#4F46E5" }]}>🛒 MyShop</Text>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Text style={[styles.headerTitle, { color: colors.label }]}>Add New Product</Text>
                <TouchableOpacity onPress={() => setDarkMode(!darkMode)} style={{ marginLeft: 12 }}>
                  <Feather name={darkMode ? "sun" : "moon"} size={28} color={darkMode ? "#FFD700" : "#4F46E5"} />
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              style={[styles.imagePicker, { backgroundColor: colors.imagePicker, borderColor: colors.border }]}
              onPress={pickImage}
            >
              {image ? (
                <Image source={{ uri: image }} style={styles.image} />
              ) : (
                <Feather name="camera" size={28} color={colors.placeholderText} />
              )}
            </TouchableOpacity>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.label }]}>Name *</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.inputBackground, color: colors.inputText, borderColor: colors.border }]}
                value={name}
                onChangeText={setName}
                placeholder="Enter product name"
                placeholderTextColor={colors.placeholderText}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.label }]}>Price *</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.inputBackground, color: colors.inputText, borderColor: colors.border }]}
                value={price}
                onChangeText={setPrice}
                placeholder="Enter price"
                keyboardType="numeric"
                placeholderTextColor={colors.placeholderText}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.label }]}>Description</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.inputBackground, color: colors.inputText, borderColor: colors.border, height: 100 }]}
                value={description}
                onChangeText={setDescription}
                placeholder="Enter description"
                multiline
                placeholderTextColor={colors.placeholderText}
              />
            </View>

            <TouchableOpacity
              style={[styles.saveButton, { backgroundColor: colors.button }, loading && styles.saveButtonDisabled]}
              onPress={handleSave}
              disabled={loading}
            >
              {loading ? <ActivityIndicator color={colors.buttonText} /> : <Text style={[styles.saveButtonText, { color: colors.buttonText }]}>Save Product</Text>}
            </TouchableOpacity>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: { flexGrow: 1, padding: 20, paddingBottom: 40 },
  header: { marginBottom: 20 },
  logo: { fontSize: 28, fontWeight: "bold" },
  headerTitle: { fontSize: 22, fontWeight: "600", marginTop: 8 },
  imagePicker: { height: 180, borderRadius: 16, marginBottom: 20, justifyContent: "center", alignItems: "center", borderWidth: 1, overflow: "hidden" },
  image: { width: "100%", height: "100%", borderRadius: 16, resizeMode: "cover" },
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 16, marginBottom: 6 },
  input: { paddingHorizontal: 16, paddingVertical: 14, borderRadius: 12, fontSize: 16, borderWidth: 1 },
  saveButton: { paddingVertical: 16, borderRadius: 12, alignItems: "center", marginTop: 10, shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.25, shadowRadius: 6, elevation: 6 },
  saveButtonDisabled: { opacity: 0.7 },
  saveButtonText: { fontSize: 18, fontWeight: "bold" },
});
