import { 
  StyleSheet, 
  Text, 
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Platform,
} from 'react-native';
import React from 'react';

import { useSelector, useDispatch } from 'react-redux';
import { useRouter } from 'expo-router';
import Ionicons from "@expo/vector-icons/Ionicons";
import { useLogoutMutation } from "../../slices/userAPiSlice";
import { logout } from "../../slices/authSlice";
import { resetCart } from "../../slices/carSlice";
import Message from "../../components/Message";
import { Colors } from '../../constants/Utils';

// 1. Fixed MenuItem: Added missing explicit return and fixed style/prop names
const MenuItem = ({ icon, title, onPress, isLast }) => {
  return (
    <TouchableOpacity style={[styles.menuItem, !isLast && styles.menuItemBorder]} onPress={onPress}>
      <Ionicons name={icon} size={22} color={Colors.primary} />
      <Text style={styles.menuItemText}>{title}</Text>
      <Ionicons name='chevron-forward' size={20} color={Colors.secondary || '#ccc'} />
    </TouchableOpacity>
  );
};

const Profile = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const router = useRouter();
  
  // 2. Fixed logout mutation declaration
  const [logoutApi] = useLogoutMutation();

  const handleLogin = () => router.push("/LoginScreen");

  const logoutHandler = async () => {
    try {
      // 3. Fixed incorrect function call name here
      await logoutApi().unwrap();

      dispatch(logout());
      dispatch(resetCart());

      router.replace("/");
    } catch (error) {
      console.log("logout error:", error);
    }
  };

  // 4. Integrated conditional logic cleanly inside one component return system
  if (!userInfo) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centeredContainer}>
          <Message variant='info'>
            <Text style={styles.messageText}>
               Please <Text style={styles.loginLink} onPress={handleLogin}> Login </Text> To see your Profile
            </Text>
          </Message>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.profileCard}>
          <Image 
            source={require("../../assets/images/profile.png")} 
            style={styles.profileImage}
          />
          {/* Grabs the full name dynamically instead of just splitting strings dangerously */}
          <Text style={styles.userName}>{userInfo?.name || "User Name"}</Text>
        </View>

        <View style={styles.menuCard}>
          <MenuItem 
            icon="person-outline"
            title="Account Information"
            onPress={() => router.push("/AccountInformation")}
          />
          <MenuItem 
            icon="document-text-outline"
            title="Orders"
            onPress={() => router.push("/order")}
          />
          <MenuItem 
            icon="cart-outline"
            title="Cart"
            onPress={() => router.push("/(screens)/Cart")}
          />
          {
            userInfo?.isAdmin && (
              <>
                <MenuItem 
                  icon="cube-outline"
                  title="Products"
                  onPress={() => router.push("/admin/ProductListScreen")}
                />
                <MenuItem 
                  icon="list-outline"
                  title="All Orders"
                  onPress={() => router.push("/admin/OrderListScreen")}
                />
                <MenuItem 
                  icon="people-outline"
                  title="Users"
                  onPress={() => router.push("/admin/UserListScreen")}
                />
              </>
            )
          }
          <MenuItem 
            icon="log-out-outline"
            title="Logout"
            onPress={logoutHandler}
            isLast
          />        
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.offWhite || '#f9f9f9',
    paddingTop: Platform.OS === "android" ? 20 : 0,
  },
  centeredContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  messageText: {
    fontSize: 16,
    textAlign: "center",
    color: Colors.textColor
  },
  loginLink: {
    color: Colors.primary,
    fontWeight: "600",
    textDecorationLine: "underline"
  },
  scrollContent: {
    alignItems: "center",
    paddingVertical: 24,
  },
  profileCard: {
    alignItems: "center",
    backgroundColor: Colors.white,
    paddingVertical: 24,
    paddingHorizontal: 16,
    borderRadius: 16,
    width: "90%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 2,
    marginVertical: 10,
  },
  profileImage: {
    width: 96,
    height: 96,
    borderRadius: 48,
    marginBottom: 12,
  },
  userName: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.textColor,
  },
  menuCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    width: "90%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.lightGray || '#eee',
  },
  menuItemText: {
    flex: 1,
    marginLeft: 16,
    fontSize: 16,
    color: Colors.textColor,
    fontWeight: "500",
  }
});
