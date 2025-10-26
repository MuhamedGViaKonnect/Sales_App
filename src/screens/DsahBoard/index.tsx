import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ScrollView,
} from 'react-native';
import SQLite from 'react-native-sqlite-storage';
import styles from './styles';
import Colors from '@common/colors';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import screenNames from '@navigation/screenNames';

SQLite.enablePromise(true);

const DashboardScreen = () => {
  const [db, setDb] = useState<SQLite.SQLiteDatabase | null>(null);
  const [totalItems, setTotalItems] = useState(0);
  const [totalInvoices, setTotalInvoices] = useState(0);
  const [totalCustomers, setTotalCustomers] = useState(0);

  const navigation = useNavigation<any>();

  // 🔹 Initialize DB only once
  useEffect(() => {
    const initDB = async () => {
      const dbConn = await SQLite.openDatabase({
        name: 'inventory.db',
        location: 'default',
      });
      setDb(dbConn);
    };
    initDB();
  }, []);

  // 🔹 Fetch totals each time the screen is focused
  useFocusEffect(
    React.useCallback(() => {
      if (db) fetchDashboardData(db);
    }, [db]),
  );

  // 🔹 Fetch totals from DB
  const fetchDashboardData = async (database: SQLite.SQLiteDatabase) => {
    try {
      // Ensure tables exist (optional safety)
      await database.executeSql(`
        CREATE TABLE IF NOT EXISTS items (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT,
          category_id INTEGER,
          price REAL,
          quantity INTEGER
        );
      `);

      await database.executeSql(`
        CREATE TABLE IF NOT EXISTS invoices (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          customer_id INTEGER,
          total REAL,
          date TEXT
        );
      `);

      await database.executeSql(`
        CREATE TABLE IF NOT EXISTS customers (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT,
          phone TEXT
        );
      `);

      // Fetch totals
      const [itemsRes] = await database.executeSql(
        'SELECT COUNT(*) as count FROM items;',
      );
      const [invoicesRes] = await database.executeSql(
        'SELECT COUNT(*) as count FROM invoices;',
      );
      const [customersRes] = await database.executeSql(
        'SELECT COUNT(*) as count FROM customers;',
      );

      setTotalItems(itemsRes.rows.item(0).count);
      setTotalInvoices(invoicesRes.rows.item(0).count);
      setTotalCustomers(customersRes.rows.item(0).count);
    } catch (error) {
      console.error('❌ Error fetching dashboard data:', error);
    }
  };

  const menuItems = [
    {
      id: 1,
      title: 'Item Menu',
      icon: 'cube-outline',
      screen: screenNames.Item,
    },
    {
      id: 2,
      title: 'Transaction Menu',
      icon: 'receipt-outline',
      screen: screenNames.Transaction,
    },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ padding: 16 }}
    >
      <Text
        style={{
          color: Colors.primary,
          alignSelf: 'center',
          fontSize: 26,
          fontWeight: 'bold',
          marginBottom: 20,
        }}
      >
        Dashboard
      </Text>

      {/* Summary Cards */}
      <View style={styles.summaryContainer}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Total Items</Text>
          <Text style={styles.summaryValue}>{totalItems}</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Total Invoices</Text>
          <Text style={styles.summaryValue}>{totalInvoices}</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Total Customers</Text>
          <Text style={styles.summaryValue}>{totalCustomers}</Text>
        </View>
      </View>

      {/* Menu Buttons */}
      <View style={{ marginTop: 20 }}>
        <FlatList
          data={menuItems}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.menuCard}
              onPress={() => navigation.navigate(item.screen)}
            >
              <Ionicons name={item.icon} size={24} color={Colors.primary} />
              <Text style={styles.menuText}>{item.title}</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </ScrollView>
  );
};

export default DashboardScreen;
