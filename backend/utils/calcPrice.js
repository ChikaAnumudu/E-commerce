function addDecimals(num) {
    return (Math.round(num * 100) / 100).toFixed(2);
}

// FIX: Spelled 'calcPrices' with a 'c' to match the import hook in orderControllers.js
export function calcPrices(orderItems) {
    // FIX: Grouped arithmetic values cleanly and placed the initial value '0' inside the reduce parameters array properly
    const itemsPrice = addDecimals(
        orderItems.reduce((acc, item) => acc + (item.price * item.qty), 0)
    );
    
    const shippingPrice = addDecimals(itemsPrice > 100 ? 0 : 100);
    
    // FIX: Simplified parsing logic to avoid overlapping double toFixed operations
    const taxPrice = addDecimals(Number(0.15 * itemsPrice));

    const totalPrice = (
        Number(itemsPrice) +
        Number(shippingPrice) +
        Number(taxPrice)
    ).toFixed(2);
    
    return { itemsPrice, shippingPrice, taxPrice, totalPrice };
}
