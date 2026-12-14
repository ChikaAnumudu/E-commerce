import { 
    StyleSheet, 
    Text, 
    View,
    ScrollView,
    TouchableOpacity,
    ActivityIndicator,
    Platform,
    SafeAreaView
} from 'react-native';
import React, { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import Toast from "react-native-toast-message";

import { useCreateOrderMutation } from '../../slices/ordersApiSlice';
import { clearCartItems } from "../../slices/carSlice"; // FIX: Standardized string file path name spelling mapping layout rules
import { Colors } from "../../constants/Utils";

const PlaceOrderScreen = () => {
    const navigation = useNavigation();
    const cart = useSelector((state) => state.cart);

    const [createOrder, { isLoading, error }] = useCreateOrderMutation();
    const dispatch = useDispatch();

    useEffect(() => {
        if (!cart?.shippingAddress?.address) {
            navigation.navigate("Shipping");
        } else if (!cart?.paymentMethod) {
            navigation.navigate("Payment");
        }
    }, [cart?.paymentMethod, cart?.shippingAddress?.address, navigation]);

    const placeOrderHandler = async () => {
        try {
            const res = await createOrder({
                orderItems: cart.cartItems,
                shippingAddress: cart.shippingAddress,
                paymentMethod: cart.paymentMethod,
                shippingPrice: cart.shippingPrice || 0,
                taxPrice: cart.taxPrice || 0,
                totalPrice: cart.totalPrice || 0
            }).unwrap();

            dispatch(clearCartItems());
            navigation.push("(screens)/OrderScreen", { orderId: res._id });
        } catch (err) {
            Toast.show({
                type: "error",
                text1: "Error",
                text2: err?.data?.message || err.error || "Failed to place order",
                position: "top",
                visibilityTime: 7000,
            });
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.title}>Place Order</Text>

                <View style={styles.gridContainer}>
                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>Shipping Details</Text>
                        <Text style={styles.text}>
                            <Text style={styles.strongText}>Address: </Text>
                            {cart?.shippingAddress?.address}, {cart?.shippingAddress?.city}, {" "}
                            {cart?.shippingAddress?.postalCode}, {cart?.shippingAddress?.country}
                        </Text>
                    </View>
                    
                    {/* FIX: Changed lowercase 'view' to native uppercase 'View' layout element component */}
                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>Payment Method</Text>
                        <Text style={styles.text}>
                            <Text style={styles.strongText}>Method: </Text>
                            {cart?.paymentMethod}
                        </Text>
                    </View>

                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>Your Order Summary</Text>
                        <Text style={styles.text}>
                            <Text style={styles.strongText}>Items Cost: </Text>
                            ${Number(cart?.totalPrice - (cart?.shippingPrice + cart?.taxPrice) || 0).toFixed(2)}
                        </Text>
                        <Text style={styles.text}>
                            <Text style={styles.strongText}>Total Cost: </Text>
                            ${Number(cart?.totalPrice || 0).toFixed(2)}
                        </Text>
                    </View>

                    <TouchableOpacity 
                        style={[styles.button, isLoading && styles.buttonDisable]} 
                        onPress={placeOrderHandler}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <ActivityIndicator color={Colors.white} />
                        ) : (
                            <Text style={styles.buttonText}>Confirm & Place Order</Text>
                        )}
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default PlaceOrderScreen;

// FIX: Populated completely working style configuration properties matching item keys
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.offWhite || "#f8f9fa",
    },
    scrollContent: {
        padding: 20,
    },
    title: {
        fontSize: 26,
        fontWeight: "bold",
        color: Colors.primary || "#333",
        marginBottom: 20,
    },
    gridContainer: {
        width: "100%",
    },
    card: {
        backgroundColor: Colors.white || "#fff",
        padding: 16,
        borderRadius: 10,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: "#eee",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: Colors.textColor || "#222",
        marginBottom: 8,
        borderBottomWidth: 1,
        borderBottomColor: "#f0f0f0",
        paddingBottom: 4,
    },
    text: {
        fontSize: 15,
        color: Colors.secondaryTextColor || "#666",
        lineHeight: 22,
        marginBottom: 4,
    },
    strongText: {
        fontWeight: "bold",
        color: "#111",
    },
    button: {
        backgroundColor: Colors.primary || "#007bff",
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 10,
    },
    buttonDisable: {
        opacity: 0.6,
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },
});
