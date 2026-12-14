import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, SafeAreaView, Platform, ActivityIndicator, } from 'react-native'; 
import React, { useState, useEffect } from 'react'; 
import { useSelector, useDispatch } from 'react-redux'; 
import Ionicons from '@expo/vector-icons/Ionicons'; 
import { useProfileMutation } from '../../slices/userAPiSlice'; 
import { setCredentials } from '../../slices/authSlice'; 
import { Colors } from '../../constants/Utils'; 
import Message from '../../components/Message'; 
import Toast from "react-native-toast-message"; 

const AccountInformation = () => { 
  const [name, setName] = useState(""); 
  const [email, setEmail] = useState(""); 
  const [password, setPassword] = useState(""); 
  const [confirmPassword, setConfirmPassword] = useState(""); 
  const [showPassword, setShowPassword] = useState(false); 
  const [showConfirmPassword, setShowConfirmPassword] = useState(false); 
  const [error, setError] = useState(""); 
  
  const { userInfo } = useSelector((state) => state.auth); 
  const [updateProfile, { isLoading: loadingUpdateProfile }] = useProfileMutation(); 
  const dispatch = useDispatch(); 

  useEffect(() => { 
    if (userInfo) { 
      setName(userInfo.name); 
      setEmail(userInfo.email); 
    } 
  }, [userInfo]); 

  const submitHandler = async () => { 
    if (password && password !== confirmPassword) { 
      setError("Passwords do not match"); 
      return; 
    } 

    try { 
      const res = await updateProfile({ 
        name, 
        email, 
        ...(password ? { password } : {}), // only send password if provided
      }).unwrap(); 
      
      dispatch(setCredentials({ ...res })); 
      setError(""); 
      setPassword(""); 
      setConfirmPassword(""); 
      
      Toast.show({ 
        type: "success", 
        text1: "Success", 
        text2: "Profile updated successfully", 
        position: "Top", 
        visibilityTime: 5000, 
      }); 
    } catch (error) { 
      setError(error?.data?.message || error?.data?.Message || "Update failed"); 
      Toast.show({ 
        type: "error", 
        text1: "Update Failed", 
        text2: error?.data?.message || error?.data?.Message, 
      }); 
    } 
  }; 

  return ( 
    <SafeAreaView style={styles.SafeArea}> 
      <ScrollView contentContainerStyle={styles.scrollContent}> 
        <Text style={styles.title}>Account Information</Text> 
        <View style={styles.formContainer}> 
          {error ? ( 
            <Message variant='error'> 
              <Text>{error}</Text> 
            </Message> 
          ) : null} 
          
          <View style={styles.inputContainer}> 
            <Text style={styles.label}>Name</Text> 
            <TextInput 
              style={styles.input} 
              placeholder='Enter Name' 
              value={name} 
              onChangeText={setName} 
            /> 
          </View> 
          
          <View style={styles.inputContainer}> 
            <Text style={styles.label}>Email</Text> 
            <TextInput 
              style={styles.input} 
              placeholder='Enter Email' 
              value={email} 
              onChangeText={setEmail} 
              autoCapitalize="none"
              keyboardType="email-address"
            /> 
          </View> 
          
          <View style={styles.inputContainer}> 
            <Text style={styles.label}>New Password</Text> 
            <View style={styles.passwordContainer}> 
              <TextInput 
                style={styles.passwordInput} 
                placeholder='Enter Password' 
                value={password} 
                onChangeText={setPassword} 
                secureTextEntry={!showPassword} 
              /> 
              <TouchableOpacity style={styles.eyeIcon} onPress={() => setShowPassword(!showPassword)}> 
                <Ionicons name={showPassword ? "eye-off-outline" : "eye-outline"} size={24} color={Colors.primary} /> 
              </TouchableOpacity> 
            </View> 
          </View> 

          <View style={styles.inputContainer}> 
            <Text style={styles.label}>Confirm Password</Text> 
            <View style={styles.passwordContainer}> 
              <TextInput 
                style={styles.passwordInput} 
                placeholder='Confirm Password' 
                value={confirmPassword} 
                onChangeText={setConfirmPassword} 
                secureTextEntry={!showConfirmPassword} 
              /> 
              <TouchableOpacity style={styles.eyeIcon} onPress={() => setShowConfirmPassword(!showConfirmPassword)}> 
                <Ionicons name={showConfirmPassword ? "eye-off-outline" : "eye-outline"} size={24} color={Colors.primary} /> 
              </TouchableOpacity> 
            </View> 
          </View> 
          
          <TouchableOpacity 
            style={styles.updateButton} 
            onPress={submitHandler} 
            disabled={loadingUpdateProfile}
          > 
            {loadingUpdateProfile ? ( 
              <ActivityIndicator color={Colors.white} /> 
            ) : ( 
              <Text style={styles.updateButtonText}>Update</Text> 
            )} 
          </TouchableOpacity> 
        </View> 
      </ScrollView> 
    </SafeAreaView> 
  ); 
}; 

export default AccountInformation; 

const styles = StyleSheet.create({ 
  SafeArea: { 
    flex: 1, 
    backgroundColor: Colors.offWhite, 
    paddingTop: Platform.OS === "android" ? 20 : 0 
  }, 
  scrollContent: { 
    flexGrow: 1, 
    justifyContent: "center", 
  }, 
  formContainer: { 
    backgroundColor: Colors.white, 
    margin: 16, 
    padding: 16, 
    borderRadius: 12, 
    shadowColor: Colors.darkGray, 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 4, 
    elevation: 2 
  }, 
  title: { 
    fontSize: 22, 
    fontWeight: "bold", 
    color: Colors.primary, 
    textAlign: "left", 
    padding: 20, 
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
    fontSize: 15, 
    color: Colors.textColor,
  }, 
  passwordContainer: { 
    flexDirection: "row", 
    alignItems: "center", 
    backgroundColor: Colors.white, 
    borderWidth: 1, 
    borderColor: Colors.lightGray, 
    borderRadius: 8, 
  }, 
  passwordInput: { 
    flex: 1, 
    padding: 12, 
    fontSize: 15, 
    color: Colors.textColor, 
  }, 
  eyeIcon: { 
    padding: 12 
  }, 
  updateButton: { 
    backgroundColor: Colors.primary, 
    padding: 16, 
    borderRadius: 8, 
    alignItems: "center", 
    marginTop: 8, 
  }, 
  updateButtonText: { 
    color: Colors.white, 
    fontSize: 16, 
    fontWeight: "bold", 
  } 
});
