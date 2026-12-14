import React from "react";
import { Modal, View, Text, Pressable, StyleSheet, Alert } from "react-native";
import { WebView } from "react-native-webview";
import { SafeAreaView } from "react-native-safe-area-context";
import AntDesign from "@expo/vector-icons/AntDesign";
import { Colors } from "../constants/Utils";

const PayPalPayment = ({
  visible,
  onClose,
  paypalHtml,
  onMessage,
  webviewRef,
}) => {
  return (
    <Modal
      animationType="slide"
      transparent={false}
      visible={visible}
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.modalSafeArea} edges={["top", "bottom"]}>
        <View style={styles.modalHeader}>
          <Text style={styles.modalTitle}>Complete Payment</Text>
          <Pressable 
            onPress={onClose} 
            style={styles.closeButton}
            accessibilityRole="button"
            accessibilityLabel="Close payment window"
          >
            <AntDesign
              style={styles.closeButtonIcon}
              name="closecircle"
              size={27}
            />
          </Pressable>
        </View>
        <View style={styles.webViewModalContainer}>
          {visible && paypalHtml ? (
            <WebView
              ref={webviewRef}
              originWhitelist={["*"]}
              source={{
                html: paypalHtml,
                baseUrl: "https://paypal.com",
              }}
              onMessage={onMessage}
              javaScriptEnabled={true}
              domStorageEnabled={true}
              thirdPartyCookiesEnabled={true}
              allowFileAccess={true}
              allowUniversalAccessFromFileURLs={true}
              allowFileAccessFromFileURLs={true}
              mixedContentMode="always"
              style={styles.webView}
              startInLoadingState={true}
              onError={(syntheticEvent) => {
                const { nativeEvent } = syntheticEvent;
                console.warn("PayPal WebView Engine Error Context: ", nativeEvent);
                Alert.alert(
                  "Error",
                  "Failed to load PayPal payment. Please try again."
                );
              }}
              onHttpError={(syntheticEvent) => {
                const { nativeEvent } = syntheticEvent;
                Alert.alert(
                  "Error",
                  `Payment server connection error status code: ${nativeEvent?.statusCode || 'Unknown'}`
                );
              }}
            />
          ) : null}
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalSafeArea: {
    flex: 1,
    backgroundColor: Colors.white || "#ffffff",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.lightGray || "#ccc",
    backgroundColor: Colors.primary || "#0070ba",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.white || "#ffffff",
  },
  closeButton: {
    padding: 8,
    borderRadius: 5,
  },
  closeButtonIcon: {
    color: Colors.white || "#ffffff",
  },
  webViewModalContainer: {
    flex: 1,
  },
  webView: {
    flex: 1,
  },
});

export default PayPalPayment;
