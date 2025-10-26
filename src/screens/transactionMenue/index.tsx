import React from 'react';
import { View, Text, TouchableOpacity, Platform } from 'react-native';

import { useNavigation } from '@react-navigation/native';
import styles from './styles';
import screenNames from '@navigation/screenNames';
import Colors from '@common/colors';
import Ionicons from 'react-native-vector-icons/Ionicons';

const TransactionMenuScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <View style={{ flex: 1, backgroundColor: Colors.white, padding: 20 }}>
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={{
          paddingHorizontal: 5,
          marginTop: Platform.OS === 'ios' ? 50 : 20,
        }}
      >
        <Ionicons name="arrow-back" size={24} color={Colors.black} />
      </TouchableOpacity>
      <View style={styles.container}>
        <Text style={styles.header}>Transaction Menu</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate(screenNames.CreateSaleInvoice)}
        >
          <Text style={styles.buttonText}>Create Sale Invoice</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate(screenNames.InvoiceList)}
        >
          <Text style={styles.buttonText}>Sale Invoice List</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default TransactionMenuScreen;
