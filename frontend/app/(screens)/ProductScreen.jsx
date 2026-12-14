import { StyleSheet, Text, View, ScrollView, TouchableOpacity, ActivityIndicator, Platform, SafeAreaView } from 'react-native';
import React, { useState, useEffect, useCallback } from 'react';
import Toast from 'react-native-toast-message';
import { useNavigation, useRoute, useFocusEffect } from '@react-navigation/native';
import { useGetProductDetailsQuery, useCreateReviewMutation } from '../../slices/productsApiSlice';
import Ionicons from '@expo/vector-icons/Ionicons'; 
import { Colors } from '../../constants/Utils';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../../slices/carSlice.js';

import Message from '../../components/Message.jsx';
import ProductImageCard from '../../components/ProductImageCard.jsx';
import ProductDetailsCard from '../../components/ProductDetailsCard.jsx';
import ProductReviewSection from "../../components/ProductReviewSection.jsx";
import AddReviewModal from '../../components/AddReviewModal.jsx';
// FIX: Removed server-side 'mongoose' module import leak entirely

const ProductScreen = () => {
    const route = useRoute();
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const { productId } = route.params || {}; 
    const [qty, setQty] = useState(1);
    const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");

    const { userInfo } = useSelector((state) => state.auth);

    const [createReview, { isLoading: loadingProductReview }] = useCreateReviewMutation();

    useEffect(() => {
        if (!productId) {
            Toast.show({
                type: "error",
                text1: "Error",
                text2: "Product Id not Found, please try again or select a product from the list",
                position: "top",
                visibilityTime: 7000,
            });
            navigation.goBack();
        }
    }, [productId, navigation]);

    // FIX: Moved data fetching hook ABOVE calculations that depend on the 'product' variable
    const {
        data: product,
        isLoading,
        refetch,
        error,
    } = useGetProductDetailsQuery(productId);

    useFocusEffect(useCallback(()=>{
            refetch();
        }, [refetch])
    );

    if (isLoading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color={Colors.primary} />
            </View>
        );
    }

    if (error) {
        const errorMessage = error?.data?.message || error.error || "An error occurred"; 
        return (
            <View style={styles.center}>
                <Message variant='error'>{errorMessage}</Message>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.errorButtonContainer}>
                    <Text style={styles.errorBackButtonText}>Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    if (!product) {
        return (
            <View style={styles.center}>
                <Message variant="info">No product data available</Message>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={styles.errorButtonContainer}
                >
                    <Text style={styles.errorBackButtonText}>Go back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    // FIX: Safely declared inventory tracking logic below the data fetching validation step
    // const disableAddToCart = product?.countInStock === 0;

    const handleAddToCart = () => {
        if (product) {
            dispatch(addToCart({ ...product, qty }));
            navigation.push("(screens)/Cart"); 
        } else {
            Toast.show({
                type: "error",
                text1: "Error",
                text2: "Product data not loaded yet. Cannot add to cart",
                position: "top",
                visibilityTime: 7000,
            });
        }
    };

    const submitReviewHandler = async () => {
        try {
            if (!rating || rating === 0) {
                Toast.show({
                    type: "error",
                    text1: "Error",
                    text2: "Please select a rating before submitting",
                    position: "top",
                    visibilityTime: 7000
                });
                return;
            }

            if (!comment.trim()) {
                Toast.show({
                    type: "error",
                    text1: "Error",
                    text2: "Please write a comment before submitting",
                    position: "top",
                    visibilityTime: 7000
                });
                return;
            }

            await createReview({
                productId,
                rating,
                comment,
            }).unwrap();

            refetch();
            Toast.show({
                type: "success",
                text1: "Success",
                text2: "Review created successfully",
                position: "top",
                visibilityTime: 7000
            });

            setRating(0);
            setComment("");
            setIsReviewModalOpen(false);
        } catch (err) {
            // FIX: Guaranteed error object lookup safety before parsing with string methods
            const errorMessage = err?.data?.message || err.error || "An unexpected error occurred";

            if (typeof errorMessage === 'string' && errorMessage.toLowerCase().includes("already reviewed")) {
                setIsReviewModalOpen(false);
            }
            Toast.show({
                type: "error",
                text1: "Error",
                text2: errorMessage,
                position: "top",
                visibilityTime: 7000
            });
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back-circle" size={40} color={Colors.primary} />
                </TouchableOpacity>
                <ProductImageCard imageUrl={product.image} />
                <ProductDetailsCard 
                    product={product} 
                    qty={qty} 
                    setQty={setQty} 
                    handleAddToCart={handleAddToCart} 
                    disableAddToCart={product?.countInStock === 0} 
                />

                <ProductReviewSection 
                    reviews={product.reviews || []}
                    userInfo={userInfo}
                    // FIX: Replaced typo on function mapping callback prop name
                    onAddReviewPress={() => setIsReviewModalOpen(true)} 
                />
            </ScrollView>

            <AddReviewModal 
                isVisiable={isReviewModalOpen} // Check if your component expects 'isVisible' vs 'isVisiable'
                onClose={() => setIsReviewModalOpen(false)}
                rating={rating}
                setRating={setRating}
                comment={comment}
                setComment={setComment}
                onSubmit={submitReviewHandler}
                isLoading={loadingProductReview}
            />
        </SafeAreaView>
    );
};

export default ProductScreen;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.offWhite,
        paddingTop: Platform.OS === "android" ? 25 : 0
    },
    center: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: Colors.offWhite,
        padding: 20,
    },
    errorButtonContainer: {
        backgroundColor: Colors.primary,
        paddingVertical: 12,
        paddingHorizontal: 25,
        borderRadius: 10,
        marginTop: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 2
    },
    errorBackButtonText: {
        color: Colors.white,
        fontWeight: "600",
        fontSize: 16,
    },
    container: {
        padding: 18,
        paddingBottom: 30,
    },
    backButton: {
        marginVertical: 10,
        alignSelf: "flex-start",
    }
});
