// FIX: Removed server-side 'mongoose' module import leak entirely
import { 
    ORDER_URL,
    PAYPAL_API_URL,
    PAYPAL_CONFIG_URL, 
} from "../constants/Urls";
// FIX: Import your base central apiSlice to call injectEndpoints on it
import { apiSlice } from "./apiSlice"; // Adjust this path to match your base apiSlice folder layout

// FIX: Changed orderApiSlice definition to inject endpoints onto your core base apiSlice
export const orderApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        createOrder: builder.mutation({
            query: (order) => ({
                url: ORDER_URL,
                method: "POST",
                body: order,
            }),
        }),

        getOrderDetails: builder.query({
            query: (id) => ({
                url: `${ORDER_URL}/${id}`,
            }),
            keepUnusedDataFor: 5,
        }),

        payOrder: builder.mutation({
            query: ({ orderId, paypalOrderId, payerId, paymentId }) => ({
                url: `${ORDER_URL}/${orderId}/pay`,
                method: "PUT",
                body: { paypalOrderId, payerId, paymentId },
            }),
        }),

        createPaypalOrder: builder.mutation({
            query: (amount) => ({
                url: `${PAYPAL_API_URL}/create-order`,
                method: "POST",
                body: { amount },
            }),
        }),

        // FIX: Spelled 'capture' correctly so the matching export hook resolves properly
        capturePaypalOrder: builder.mutation({
            query: (paypalOrderId) => ({
                url: `${PAYPAL_API_URL}/capture-order`,
                method: "POST",
                body: { orderId: paypalOrderId } // Double check if your backend expects 'orderId' or 'orderID'
            }),
        }),

        getPaypalClientId: builder.query({
            query: () => ({
                url: PAYPAL_CONFIG_URL,
            }),
            keepUnusedDataFor: 5,
        }),

        getMyOrders: builder.query({
            query: () => ({
                url: `${ORDER_URL}/mine`,
            }),
            keepUnusedDataFor: 5,
        }),
        
        getOrders: builder.query({
            query: () => ({
                url: ORDER_URL,
            }),
            keepUnusedDataFor: 5,
        }),

        deliverOrder: builder.mutation({
            query: (orderId) => ({
                url: `${ORDER_URL}/${orderId}/deliver`,
                method: "PUT",
            }),
        }),
    }),
});

// FIX: Aligned auto-generated hook syntax properties perfectly with endpoint keys and removed duplicates
export const {
    useCreateOrderMutation,
    useGetOrderDetailsQuery,
    usePayOrderMutation,
    useCreatePaypalOrderMutation,
    useCapturePaypalOrderMutation,
    useGetPaypalClientIdQuery, // Spelled 'Paypal' correctly
    useGetMyOrdersQuery,       // Kept this singular declaration
    useGetOrdersQuery,         // Added the missing export for the getOrders query
    useDeliverOrderMutation,   // Spelled 'DeliverOrder' correctly
} = orderApiSlice;
