import { 
  StyleSheet, 
  Text, 
  View, 
  ActivityIndicator, 
  SafeAreaView, 
  Platform, 
  TouchableOpacity,
  FlatList // 1. Added missing FlatList import
} from 'react-native';
import React from 'react';
import { useSelector } from 'react-redux';
import { useRouter, useFocusEffect } from 'expo-router';
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useGetMyOrdersQuery } from '../../slices/ordersApiSlice';
import { Colors } from '../../constants/Utils';
import Message from '../../components/Message'; // 2. Added missing Message import

const Order = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const { data: orders, isLoading, error, refetch } = useGetMyOrdersQuery(undefined, {
    skip: !userInfo, // Don't run query if user isn't logged in
  });

  const router = useRouter();

  useFocusEffect(
    React.useCallback(() => {
      if (userInfo) {
        refetch();
      }
    }, [refetch, userInfo])
  );

  const handleLoginPress = () => {
    router.push("/LoginScreen");
  };

  // 3. Fixed SafeArrayView spelling typo to SafeAreaView
  if (!userInfo) {
    return (
      <SafeAreaView style={styles.SafeArea}>
        <View style={[styles.container, styles.messageContainer]}>
          <Message variant="info">
            <Text style={styles.messageText}>
              Please{" "}
              <Text style={styles.loginLink} onPress={handleLoginPress}>
                Login
              </Text>{" "}
              to see your orders
            </Text>
          </Message>
        </View>
      </SafeAreaView>
    );
  }

  if (isLoading) {
    return (
      <SafeAreaView style={styles.SafeArea}>
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  if (orders && orders.length === 0) {
    return (
      <SafeAreaView style={styles.SafeArea}>
        <View style={[styles.container, styles.messageContainer]}>
          <Message variant="info">
            <Text style={styles.messageText}>
              You haven't made any orders yet
            </Text>
          </Message>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.SafeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>My Orders</Text>
        
        <View style={styles.tableHeader}>
          <Text style={[styles.headerCell, { flex: 1 }]}>#</Text>
          <Text style={[styles.headerCell, { flex: 2 }]}>Total</Text>
          <Text style={[styles.headerCell, { flex: 3 }]}>Paid</Text>
          <Text style={[styles.headerCell, { flex: 3 }]}>Delivered</Text>
          <Text style={[styles.headerCell, { flex: 1 }]}>View</Text>
        </View>

        <FlatList 
          data={orders}
          keyExtractor={(item) => item._id}
          contentContainerStyle={{ paddingBottom: 20 }}
          renderItem={({ item, index }) => ( // 4. Standardized variable references to item
            <View style={styles.tableRow}>
              <Text style={[styles.cell, { flex: 1 }]}>{index + 1}</Text>
              <Text style={[styles.cell, { flex: 2 }]}>
                ${item.totalPrice}
              </Text>
              
              <View style={[styles.cell, { flex: 3, alignItems: "center" }]}>
                {item.isPaid ? (
                  <Text style={styles.statusTextSuccess}>
                    {item.paidAt?.substring(0, 10)}
                  </Text> 
                ) : (
                  // 5. Fixed FontAwesome name 'time' to 'times-circle'
                  <FontAwesome name='times-circle' size={16} color={Colors.textRed || '#ff0000'} /> 
                )}
              </View>

              <View style={[styles.cell, { flex: 3, alignItems: "center" }]}>
                {item.isDelivered ? (
                  <Text style={styles.statusTextSuccess}>
                    {item.deliveredAt?.substring(0, 10)}
                  </Text> 
                ) : (
                  <FontAwesome name='times-circle' size={16} color={Colors.textRed || '#ff0000'} /> 
                )}
              </View>

              <TouchableOpacity 
                style={[styles.cell, { flex: 1, alignItems: "center" }]}
                onPress={() =>
                  // 6. Fixed broken routing bracket path string structure
                  router.push({
                    pathname: "/OrderScreen", 
                    params: { orderId: item._id },
                  })
                }
              >
                <FontAwesome name='eye' size={18} color={Colors.primary} />
              </TouchableOpacity>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
};

export default Order;

const styles = StyleSheet.create({
  SafeArea: {
    flex: 1,
    backgroundColor: Colors.offWhite,
    paddingTop: Platform.OS === "android" ? 20 : 0,
  }, // 7. Fixed missing comma syntax error right here
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: Colors.offWhite,
  },
  messageContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    color: Colors.primary,
    textAlign: "left",
    marginVertical: 16,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  messageText: {
    fontSize: 16,
    textAlign: "center",
    color: Colors.textColor,
  },
  loginLink: {
    color: Colors.primary,
    textDecorationLine: "underline",
  },
  tableHeader: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    paddingBottom: 8,
    marginBottom: 8,
  },
  headerCell: {
    fontWeight: 'bold',
    textAlign: 'center',
    color: Colors.textColor,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    alignItems: 'center',
  },
  cell: {
    textAlign: 'center',
    color: Colors.textColor,
  },
  statusTextSuccess: {
    color: 'green',
    fontSize: 12,
  }
});
