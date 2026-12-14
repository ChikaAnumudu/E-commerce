import { PRODUCT_URL } from "../constants/Urls.js";
import { apiSlice } from "./apiSlice";

export const productApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getProducts: builder.query({
            query: ({ keyword, pageNumber }) => ({
                url: PRODUCT_URL,
                params: { keyword, pageNumber }
            }),
            keepUnusedDataFor: 5,
            providesTags: ["Product"], // Standardized casing
        }),
        getProductDetails: builder.query({
            query: (productId) => ({
                url: `${PRODUCT_URL}/${productId}`
            }),
            keepUnusedDataFor: 5,
            providesTags: ["Product"], // Fixed casing from "product" to "Product"
        }),
        CreateReview: builder.mutation({
            query: (data) => ({
                url: `${PRODUCT_URL}/reviews`,
                method: "POST",
                body: data,
            }),
            invalidatesTags: ["Product"],
        }),
        deleteProduct: builder.mutation({
            query: (productId) => ({
                url: `${PRODUCT_URL}/${productId}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Product"], // Fixed casing from "product" to "Product"
        }),
        updateProduct: builder.mutation({
            query: (data) => ({
                url: `${PRODUCT_URL}/${data.productId}`,
                method: "PUT",
                body: data,
            }),
            invalidatesTags: ["Product"],
        }),
        uploadProductImage: builder.mutation({
            query: (data) => ({
                url: "/api/upload",
                method: "POST",
                body: data,
            }),
        }),
        createProduct: builder.mutation({
            query: () => ({
                url: PRODUCT_URL,
                method: "POST",
            }),
            invalidatesTags: ["Product"], // Fixed typo "invslidatesTags"
        }),
    }),
});

export const { 
    useGetProductsQuery, 
    useGetProductDetailsQuery, 
    useCreateReviewMutation,
    useDeleteProductMutation,
    useUpdateProductMutation,
    useUploadProductImageMutation,
    useCreateProductMutation,
} = productApiSlice;
