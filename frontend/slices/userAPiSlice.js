// import {apiSlice} from "./apiSlice";
// import {USERS_URL} from "../constants/Urls";

// // ❌ Do not import directly from the root package
// import { buildCreateApi } from '@reduxjs/toolkit'; 



// export const userApiSlice = apiSlice.injectEndpoints({
//     login: buildCreateApi.mutation({
//         query:(data)=>({
//             url:`${USERS_URL}/auth`,
//             method: "POST",
//             body:data
//         })
//     }),

//     register:buildCreateApi.mutation({
//         query: (data) => ({
//             url: `${USERS_URL}`,
//             method: "POST",
//             body: data,
//         }),
//     }),

//     logout:builder.mutation({
//         query: ()=>({
//             url: `${USERS_URL}/logout`,
//             method: "POST",
//         })
//     })
// })


// export const { useLoginMutation, useLogoutMutation, useRegisterMutation } = userApiSlice;

import { apiSlice } from "./apiSlice";
import { USERS_URL } from "../constants/Urls";
import profile from "../app/(tabs)/profile";

export const userApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    
    login: builder.mutation({
      query: (data) => ({
        url: `${USERS_URL}/auth`,
        method: "POST",
        body: data,
      }),
    }),

    register: builder.mutation({
      query: (data) => ({
        url: `${USERS_URL}`,
        method: "POST",
        body: data,
      }),
    }),

    logout: builder.mutation({
      query: () => ({
        url: `${USERS_URL}/logout`,
        method: "POST",
      }),
    }),

    profile: builder.mutation({
      query: (data) => ({
        url: `${USERS_URL}/profile`,
        method: "PUT",
        body: data,
      }),
    }),    

    getUsers: builder.query({
      query: () => ({
        url: USERS_URL,
      }),
      providesTags: ['User'],
      keppUnusedDataFor: 5,
    }),

    deleteUser: builder.mutation({
      query:(userId)=>({
        url:`${USERS_URL}/${userId}`,
        method: "DELETE",
      })
    }),

    getUserDetails: builder.query({
      query: (id) => ({
        url: `${USERS_URL}/${id}`,
      }),
      keepUnusedDataFor: 5,
    }),

    updateUserDetails: builder.mutation({
      query:(datd) => ({
        url: `${USERS_URL}/${data.userId}`,
        method: "PUT",
        body: data
      }),
      invalidatasTags: ["User"],
    }),

  }), // End of endpoints wrapper
});

export const { 
  useLoginMutation, 
  useLogoutMutation, 
  useRegisterMutation, 
  useProfileMutation,
  useGetUsersQuery,
  useDeleteUserMutation, 
  useGetUserDetailsQuery,
  useUpdateUserMutation
} = userApiSlice;
