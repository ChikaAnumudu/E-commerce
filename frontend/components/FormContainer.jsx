import { StyleSheet, Dimensions, KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import React from 'react'; // FIX: Removed the incorrect top-level { Children } API import
import { Colors } from '../constants/Utils';

const { width } = Dimensions.get("window");

// FIX: Added the lowercase 'children' prop to capture everything wrapped inside this container
const FormContainer = ({ children }) => {
  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"} 
      style={styles.KeyboardAvoidingView} 
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
    >
        <ScrollView
            contentContainerStyle={styles.scrollContainer}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
        >
            {/* FIX: Swapped lowercase 'view' to valid uppercase native 'View' wrapper */}
            <View style={styles.scrollContainer}>
                {/* FIX: Swapped lowercase 'view' to 'View' and replaced the React utility with the actual children prop */}
                <View style={styles.innerContainer}>
                  {children}
                </View>
            </View>
        </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default FormContainer;

const styles = StyleSheet.create({
    KeyboardAvoidingView: {
        flex: 1
    },
    scrollContainer: {
        flexGrow: 1,
        justifyContent: "center",
        backgroundColor: Colors.white, // Moved background layout property to the core outer scroll area
    },
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 20,
    },
    innerContainer: {
        width: "100%",
        maxWidth: 400,
        paddingHorizontal: 16,
    }
});
