

import { Stack } from 'expo-router';
import { Provider } from 'react-redux';
import store, { persistor } from '../store';
import Toast from 'react-native-toast-message';
// 1. Notice the capital P here:
import { PersistGate } from "redux-persist/integration/react";

const RootLayout = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="(screens)" options={{ headerShown: false }} />
        </Stack>
        <Toast />
      </PersistGate>
    </Provider>
  );
}

export default RootLayout;

