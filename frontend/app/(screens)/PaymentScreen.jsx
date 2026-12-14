import { 
    StyleSheet, 
    Text, 
    View,
    TouchableOpacity,
    SafeAreaView,
} from 'react-native';
import React, { useEffect, useState } from 'react';
// import { useReducer } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { savePaymentMethod } from '../../slices/carSlice';
import FormContainer from "../../components/FormContainer";
import { MaterialIcons } from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/Utils';

const PaymentScreen = () => {
    const router = useRouter();
    const dispatch = useDispatch();
    const cart = useSelector((state)=> state.cart);
    const { shippingAdress } = cart;

    const [paymentMethod, setPaymentMethod ] = useState("Payapal");

    useEffect(()=>{
        if (!shippingAdress || !shippingAdress.address) {
            router.replace("(screens)/shippingScreen");
        }
    }, [shippingAdress, router]);

    const submitHandler = ()=> {
      if (!paymentMethod){
        Alert.alert("Error", "Please Select Payment method");
        return;
      }

      dispatch(savePaymentMethod(paymentMethod));
      router.push("(screens)/PlaceOrderScreen")
    }
    

  return (
    <SafeAreaView>
      <FormContainer>
        <View style={styles.formGroup}>
          <Text style={styles.radioLabel}>Select Method:</Text>
          <View style={styles.radioGroup}>
            <TouchableOpacity style={styles.radioButton} onPress={()=> setPaymentMethod("PayPal")}>
              <MaterialIcons name={
                paymentMethod === "PayPal"
                ? "radio-button-checked"
                : "radio-button-unchecked"
              }
              size={24}
              color={Colors.primary}
              />
            </TouchableOpacity>
          </View>
        </View>
        <TouchableOpacity style={styles.button} onPress={submitHandler}>
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
      </FormContainer>

    </SafeAreaView>

  )
}

export default PaymentScreen

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.offWhite,
  },
  formGroup:{
    marginBottom: 20,
  },
  lebel: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.textColor,
    marginBottom: 10,
  },
  radioButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    marginBottom: 10,
    backgroundColor: Colors.white,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.lightGray,
  },
  radioLabel: {
    fontSize: 16,
    color: Colors.textColor,
    marginLeft: 10,
  },
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
    width: "100%",
  },
  buttonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: "bold",
  }
})