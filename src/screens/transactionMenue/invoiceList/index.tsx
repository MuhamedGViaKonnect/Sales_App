import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert } from 'react-native';
import SQLite from 'react-native-sqlite-storage';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import Colors from '@common/colors';
import styles from './styles';

SQLite.enablePromise(true);

const InvoiceListScreen = () => {
  const navigation = useNavigation<any>();

  const [db, setDb] = useState<SQLite.SQLiteDatabase | null>(null);
  const [invoices, setInvoices] = useState<
    {
      id: number;
      invoice_number: string;
      customer_name: string;
      date: string;
      total: number;
    }[]
  >([]);

  // --- Initialize DB ---
  useEffect(() => {
    const initDB = async () => {
      const dbConnection = await SQLite.openDatabase({
        name: 'inventory.db',
        location: 'default',
      });
      setDb(dbConnection);

      // Create invoices table if not exists
      await dbConnection.executeSql(`
        CREATE TABLE IF NOT EXISTS invoices (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          invoice_number TEXT,
          customer_id INTEGER,
          date TEXT,
          total REAL,
          vat REAL,
          due REAL
        );
      `);

      await dbConnection.executeSql(`
        CREATE TABLE IF NOT EXISTS customers (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT,
          phone TEXT
        );
      `);

      loadInvoices(dbConnection);
    };
    initDB();
  }, []);

  // --- Load invoices ---
  const loadInvoices = async (database: SQLite.SQLiteDatabase) => {
    try {
      const res = await database.executeSql(`
        SELECT invoices.id, invoices.invoice_number, invoices.date, invoices.total,
               customers.name as customer_name
        FROM invoices
        LEFT JOIN customers ON invoices.customer_id = customers.id
        ORDER BY invoices.id DESC
      `);

      const list: {
        id: number;
        invoice_number: string;
        customer_name: string;
        date: string;
        total: number;
      }[] = [];

      for (let i = 0; i < res[0].rows.length; i++) {
        list.push(res[0].rows.item(i));
      }

      setInvoices(list);
    } catch (err) {
      console.log('❌ Error loading invoices:', err);
      Alert.alert('Error loading invoices');
    }
  };

  // --- Refresh on focus ---
  useFocusEffect(
    React.useCallback(() => {
      if (db) loadInvoices(db);
    }, [db]),
  );

  // --- Render Invoice Item ---
  const renderInvoiceItem = ({ item }: any) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        Alert.alert('Invoice Selected', `Invoice: ${item.invoice_number}`)
      }
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={styles.sectionTitle}>{item.invoice_number}</Text>
        <Text style={styles.amountValue}>${item.total.toFixed(2)}</Text>
      </View>
      <Text style={{ color: Colors.gray_999, marginTop: 4 }}>
        Customer: {item.customer_name || 'Unknown'}
      </Text>
      <Text style={{ color: Colors.gray_999 }}>
        Date: {new Date(item.date).toLocaleDateString()}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{ marginRight: 16 }}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Invoices</Text>
      </View>

      {invoices.length === 0 ? (
        <View
          style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
        >
          <Text style={{ color: Colors.gray_999 }}>
            No invoices created yet.
          </Text>
        </View>
      ) : (
        <FlatList
          data={invoices}
          keyExtractor={item => item.id.toString()}
          renderItem={renderInvoiceItem}
          contentContainerStyle={{ padding: 16 }}
        />
      )}
    </View>
  );
};

export default InvoiceListScreen;
