// 


import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { apiSlice } from "./slices/apiSlice";
import cartSliceReducer from "./slices/carSlice";
import authReducer from  "./slices/authSlice";

const persisConfig = {
    key: "root",
    storage: AsyncStorage, 
    whitelist: ["auth", "cart"]
};

const rootReducer = combineReducers({
    [apiSlice.reducerPath]: apiSlice.reducer,
    auth: authReducer,
    cart: cartSliceReducer,
})

const persistedReducer = persistReducer(persisConfig, rootReducer);

const store = configureStore({
    reducer: persistedReducer,
    // 2. FIXED: Corrected 'getDefaulMiddleware' typo to 'getDefaultMiddleware'
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({
        serializableCheck: {
            ignoredActions: [
                "persist/PERSIST",
                "persist/REHYDRATE",
                "persist/REGISTER",
            ]
        }
    }).concat(apiSlice.middleware),
    devTools: true
});

export const persistor = persistStore(store);
export default store;
