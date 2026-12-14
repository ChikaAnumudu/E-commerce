import {
    StyleSheet,
    Text,
    View,
    TextInput,
    TouchableOpacity,
    ActivityIndicator,
    ScrollView,
    Platform,
    SafeAreaView,
    KeyboardAvoidingView,
    Switch,
} from "react-native";
import React, { useState, useEffect} from "react";
import { useRouter, useLocalSearchParams } from "expo-router";
import Message from "../../../components/Message";
import { Colors } from "../../../constants/Utils";
import Ionicons from "@expo/vector-icons/Ionicons";
import Toast from "react-native-toast-message";
import {
    useGetUserDetailsQuery,
    useUpdateUserMutation,
} from "../../../slices/userAPiSlice";

const UserEditScreen = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [isAdmin, setISAdmin] = useState(false);

    const router = useRouter();
    const params = useLocalSearchParams();
    const userId = params.id;

    const {
        data: user,
        isLoading,
        error,
        refetch,
    } = useGetUserDetailsQuery(userId);

    const [updateUser, { isLoading: loadingUpdate }] = useUpdateUserMutation();

    const submitHandler = async () => {
        try {
            await updateUser({ userId, name, email, isAdmin });

            Toast.show({
                type: "success",
                text1: "Success",
                text2: "User updated successfully",
            });
            refetch();
            router.replace("/admin/userListScreen");
        } catch (error) {
            Toast.show({
                type: "error",
                text1: "error",
                text2: error?.data?.message || error.error,
            });
        }
    };

    useEffect(() => {
        if (user) {
            setName(user.name);
            setEmail(user.email);
            setISAdmin(user.isAdmin);
        }
    }, [user]);


    return (
        <SafeAreaView style={styles.SafeArea}>
            <KeyboardAvoidingView 
                style={{ flex: 1 }}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0}
            >
                <ScrollView
                    style={styles.container}
                    contentContainerStyle={styles.scrollContent}
                >
                    <View style={styles.header}>
                        <TouchableOpacity
                            onPress={()=>router.push("/admin/UserListScreen")}
                            style={styles.backButton}
                        >
                            <Ionicons 
                                name="chevron-back-circle"
                                size={35}
                                color={Colors.primary}
                            />
                        </TouchableOpacity>
                        <Text style={styles.title}>Edit User</Text>
                    </View>

                    <View style={styles.actualFormContainer}>
                        {loadingUpdate && (
                            <ActivityIndicator size="large" color={Colors.primary} />
                        )}
                        {isLoading ? (
                            <ActivityIndicator size="large" color={Colors.primary} />
                        ) : error ? (
                            <Message variant="error">
                                {error?.data?.message || error.error}
                            </Message>
                        ) : (
                            <View style={styles.form}>
                                <View style={styles.inputContainer}>
                                    <Text style={styles.label}>Name</Text>
                                    <TextInput 
                                        style={styles.input}
                                        placeholder="Enter name"
                                        value={name}
                                        onChangeText={setName}
                                    />
                                </View>
                                <View style={styles.inputContainer}>
                                    <Text style={styles.label}>Name</Text>
                                    <TextInput 
                                        style={styles.input}
                                        placeholder="Enter email"
                                        value={email}
                                        onChangeText={setEmail}
                                    />
                                </View>

                                <View style={styles.switchContainer}>
                                    <Text style={styles.label}>Is Admin</Text>
                                    <Switch
                                        value={isAdmin}
                                        onValueChange={setISAdmin}
                                        trackColor={{
                                            false: Colors.lightGray,
                                            true: Colors.primary,
                                        }}
                                        thumbColor={Colors.white}
                                    />
                                </View>

                                <TouchableOpacity style={styles.button} onPress={submitHandler}>
                                    <Text style={styles.buttonText}>Update</Text>
                                </TouchableOpacity>


 
                            </View>

                        )}
                    </View>


                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

const Styles = StyleSheet.create({
    SafeArea: {
        flex: 1,
        backgroundColor: Colors.offWhite,
        paddingTop: Platform.OS === "android" ? 20 : 0,
    },
    container: {
        flex: 1,
    },
    scrollContent: {
        flex: 1,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        padding: 20,
    },
    backButton: {
        marginRight: 10,
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
        color: Colors.primary,
    },
    actualFormContainer: {
        backgroundColor: Colors.white,
        margin: 16,
        padding: 16,
        borderRadius: 12,
        shadowColor: Colors.darkGray,
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    form: {
        width: "100%",
    },
    inputContainer: {
        marginBottom: 16,
    },
    label: {
        fontSize: 14,
        fontWeight: "500",
        color: Colors.textColor,
        marginBottom: 8,
    },
    input: {
        backgroundColor: Colors.white,
        borderWidth: 1,
        borderColor: Colors.lightGray,
        borderRadius: 8,
        padding: 12,
        fontSize: 16, 
        color: Colors.textColor
    },
    switchContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 16,
        paddingRight: 10,
    },
    button: {
        padding: 16,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 8,
        backgroundColor: Colors.primary,
    },
    buttonText: {
        color: Colors.white,
        fontSize: 16,
        fontWeight: "600",
    }
})