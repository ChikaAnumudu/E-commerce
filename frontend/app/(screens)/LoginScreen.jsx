import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  Keyboard, 
  Image, 
  TouchableNativeFeedback, 
  ActivityIndicator 
} from 'react-native';
import React, { useState, useEffect } from 'react';
import { Link, useRouter, useLocalSearchParams } from 'expo-router';

import { useSelector, useDispatch } from 'react-redux';
import { useLoginMutation } from "../../slices/userAPiSlice";
import { setCredentials } from "../../slices/authSlice";
import Toast from "react-native-toast-message";
import FormContainer from "../../components/FormContainer";
import { Colors } from "../../constants/Utils";
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

const LoginScreen = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch(); // FIX: Named variable matching dispatch standards
  const router = useRouter();

  const [login, { isLoading }] = useLoginMutation();

  const { userInfo } = useSelector((state) => state.auth);
  const localSearchParams = useLocalSearchParams();

  const redirect = localSearchParams.redirect || "/";

  useEffect(() => {
    if (userInfo) {
      router.replace(redirect);
    }
  }, [userInfo, redirect, router]);

  const submitHandler = async () => {
    Keyboard.dismiss();
    try {
      // FIX: Trigger and await the login API mutation to define the 'res' variable
      const res = await login({ email, password }).unwrap();
      
      // FIX: Changed broken browser utility 'dispatchEvent' to Redux 'dispatch'
      dispatch(setCredentials({ ...res }));
      router.replace(redirect);

    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Login Failed",
        text2: error?.data?.message || error.error || "An unexpected error occurred",
        position: "top",
        visibilityTime: 7000,
      });
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    // FIX: Wrapped contents within a single View node so TouchableNativeFeedback functions safely
    <TouchableNativeFeedback onPress={Keyboard.dismiss}>
      <View style={{ flex: 1 }}>
        <FormContainer>
          {/* FIX: Changed lowercase 'view' elements to standard uppercase 'View' components */}
          <View style={styles.logoContainer}>
            <Image source={require("../../assets/images/logo.png")} style={styles.logo}/>
            <Text style={styles.slogan}>One Login and endless choices </Text>
          </View>
          
          <Text style={styles.title}>Sign In </Text>
          
          <View style={styles.formGroup}>
            <Text style={styles.label}>Email Address:</Text>
            <TextInput
              style={styles.input}
              placeholder='Enter Email'
              keyboardType='email-address'
              autoCapitalize='none'
              value={email}
              onChangeText={setEmail} 
            />
          </View>
          
          <View style={styles.formGroup}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordInputContainer}>
              <TextInput 
                style={styles.passwordInput}
                placeholder='Enter Password'
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity 
                onPress={togglePasswordVisibility}
                style={styles.passwordToggle}
              >
                {showPassword ? (
                  <FontAwesome6 name="eye-slash" size={20} color={Colors.primary}/>
                ) : (
                  <FontAwesome6 name="eye" size={20} color={Colors.primary} />
                )}
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.button, isLoading && styles.buttonDisable]}
            onPress={submitHandler}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color={Colors.white}/>
            ) : (
              <Text style={styles.buttonText}>Sign In</Text>
            )}
          </TouchableOpacity>

          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>
              New User?{" "}
              <Link href={{ pathname: "/RegisterScreen", params: redirect !== "/" ? { redirect } : {} }} style={styles.registerLink}>
                Register
              </Link>
            </Text>
          </View>
                
        </FormContainer>
      </View>
    </TouchableNativeFeedback>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  logoContainer: {
    alignItems: "center",
    marginBottom: 30,
  },
  logo: {
    width: 150,
    height: 150,
    resizeMode: "contain",
    marginBottom: 10,
  },
  slogan: {
    fontSize: 24,
    color: Colors.secondaryTextColor,
    textAlign: "center"
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
    color: Colors.textColor
  },
  formGroup: {
    marginBottom: 16
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.textColor,
    marginBottom: 8,
  },
  input: {
    width: "100%",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#ccc", // FIX: Changed from duplicate invalid borderRadius layout key
    borderRadius: 8,
    backgroundColor: Colors.white,
    color: Colors.textColor
  },
  passwordInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    backgroundColor: Colors.white,
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 12,
    color: Colors.textColor,
  },
  passwordToggle: {
    padding: 10,
    position: "absolute",
    right: 5,
  },
  button: {
    width: "100%",
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
    borderRadius: 8
  },
  buttonDisable: {
    opacity: 0.7
  },
  buttonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: "bold",
  },
  registerContainer: {
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 10,
  },
  registerText: {
    fontSize: 14,
    color: Colors.secondaryTextColor
  },
  registerLink: {
    color: Colors.primary,
    fontWeight: "bold",
    textDecorationLine: "underline"
  }
});
