import AsyncStorage from "@react-native-async-storage/async-storage"; // FIXED: Added 'c'

export const addDecimals = (num) => {
    return (Math.round(num * 100) / 100).toFixed(2); // FIXED: Math bug
};

export const updateCart = (state) => {
    const itemsPrice = state.cartItems.reduce(
        (acc, item) => acc + (item.price * item.qty),
        0
    );
    state.itemsPrice = addDecimals(itemsPrice);

    const shippingPrice = itemsPrice > 100 ? 0 : 10;
    state.shippingPrice = addDecimals(shippingPrice);

    const taxPrice = 0.15 * itemsPrice; // FIXED: Tax calculation
    state.taxPrice = addDecimals(taxPrice); // FIXED: Variable naming case

    const totalPrice = 
        Number(state.itemsPrice) + 
        Number(state.shippingPrice) + 
        Number(state.taxPrice);

    state.totalPrice = addDecimals(totalPrice);

    // FIXED: Changed AsynStorage to AsyncStorage to match the correct import
    AsyncStorage.setItem("cart", JSON.stringify(state)).catch((err) => 
        console.error("Error saving cart to AsyncStorage:", err)
    );

    return state;
};
