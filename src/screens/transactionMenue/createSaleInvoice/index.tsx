import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import DatePicker from 'react-native-date-picker';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import SQLite from 'react-native-sqlite-storage';
import { Dropdown } from 'react-native-element-dropdown';
import Colors from '@common/colors';
import styles from './styles';

SQLite.enablePromise(true);

const CreateSaleInvoiceScreen = () => {
  const navigation = useNavigation<any>();

  // --- Database ---
  const [db, setDb] = useState<SQLite.SQLiteDatabase | null>(null);

  // --- Data Lists ---
  const [customers, setCustomers] = useState<
    { id: number; name: string; phone?: string }[]
  >([]);
  const [categories, setCategories] = useState<{ id: number; name: string }[]>(
    [],
  );
  const [items, setItems] = useState<
    { id: number; name: string; price: number }[]
  >([]);

  // --- Selected Values ---
  const [selectedCustomerId, setSelectedCustomerId] = useState<number | null>(
    null,
  );
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null,
  );
  const [selectedItemId, setSelectedItemId] = useState<number | null>(null);

  // --- Invoice Info ---
  const [invoiceDate, setInvoiceDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');
  const [invoiceNumber] = useState(generateInvoiceNumber());

  // --- Calculations ---
  const qtyNum = parseFloat(quantity) || 0;
  const priceNum = parseFloat(price) || 0;
  const extended = qtyNum * priceNum;
  const vat = extended * 0.15;
  const total = extended + vat;

  // --- Functions ---
  function generateInvoiceNumber() {
    const now = new Date();
    const year = now.getFullYear().toString().slice(-2);
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const time =
      String(now.getHours()).padStart(2, '0') +
      String(now.getMinutes()).padStart(2, '0') +
      String(now.getSeconds()).padStart(2, '0');
    return `INV-${year}${month}${day}-${time}`;
  }

  // --- Initialize Database ---
  useEffect(() => {
    const initDB = async () => {
      const dbConnection = await SQLite.openDatabase({
        name: 'inventory.db',
        location: 'default',
      });
      setDb(dbConnection);

      // Create tables if not exists
      await dbConnection.executeSql(`
        CREATE TABLE IF NOT EXISTS customers (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT,
          phone TEXT
        );
      `);
      await dbConnection.executeSql(`
        CREATE TABLE IF NOT EXISTS categories (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT
        );
      `);
      await dbConnection.executeSql(`
        CREATE TABLE IF NOT EXISTS items (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT,
          category_id INTEGER,
          price REAL
        );
      `);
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
        CREATE TABLE IF NOT EXISTS invoice_items (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          invoice_id INTEGER,
          item_id INTEGER,
          quantity REAL,
          price REAL
        );
      `);

      // Load initial data
      loadCustomers(dbConnection);
      loadCategories(dbConnection);
    };
    initDB();
  }, []);

  // --- Load Customers ---
  const loadCustomers = async (database: SQLite.SQLiteDatabase) => {
    try {
      const res = await database.executeSql(
        'SELECT * FROM customers ORDER BY id DESC',
      );
      const list: { id: number; name: string; phone?: string }[] = [];
      for (let i = 0; i < res[0].rows.length; i++)
        list.push(res[0].rows.item(i));
      setCustomers(list);
    } catch (err) {
      console.log('❌ Error loading customers:', err);
    }
  };

  // --- Load Categories ---
  const loadCategories = async (database: SQLite.SQLiteDatabase) => {
    try {
      const res = await database.executeSql(
        'SELECT * FROM categories ORDER BY id DESC',
      );
      const list: { id: number; name: string }[] = [];
      for (let i = 0; i < res[0].rows.length; i++)
        list.push(res[0].rows.item(i));
      setCategories(list);
    } catch (err) {
      console.log('❌ Error loading categories:', err);
    }
  };

  // --- Load Items by Category ---
  useEffect(() => {
    if (!db || !selectedCategoryId) {
      setItems([]);
      setSelectedItemId(null);
      setPrice('');
      return;
    }

    const fetchItems = async () => {
      try {
        const res = await db.executeSql(
          'SELECT * FROM items WHERE category_id = ? ORDER BY id DESC',
          [selectedCategoryId],
        );

        const list: { id: number; name: string; price: number }[] = [];
        for (let i = 0; i < res[0].rows.length; i++)
          list.push(res[0].rows.item(i));

        setItems(list);
        setSelectedItemId(null);
        setPrice('');
      } catch (err) {
        console.log('❌ Error fetching items:', err);
      }
    };

    fetchItems();
  }, [selectedCategoryId, db]);

  // --- Auto set price when item selected ---
  useEffect(() => {
    if (!selectedItemId) return;
    const selectedItem = items.find(i => i.id === selectedItemId);
    if (selectedItem) setPrice(selectedItem.price.toString());
  }, [selectedItemId, items]);

  // --- Refresh Customers when screen focused ---
  useFocusEffect(
    useCallback(() => {
      if (db) loadCustomers(db);
    }, [db]),
  );

  // --- Save Invoice ---
  const saveInvoice = async () => {
    if (!selectedCustomerId || !selectedItemId || !quantity || !price) {
      return Alert.alert('Please fill all required fields');
    }
    if (!db) return;

    try {
      const result = await db.executeSql(
        'INSERT INTO invoices (invoice_number, customer_id, date, total, vat, due) VALUES (?, ?, ?, ?, ?, ?)',
        [
          invoiceNumber,
          selectedCustomerId,
          invoiceDate.toISOString(),
          total,
          vat,
          total,
        ],
      );

      const invoiceId = result[0].insertId;

      await db.executeSql(
        'INSERT INTO invoice_items (invoice_id, item_id, quantity, price) VALUES (?, ?, ?, ?)',
        [invoiceId, selectedItemId, qtyNum, priceNum],
      );

      Alert.alert('✅ Invoice saved successfully!');
      resetForm();
    } catch (err) {
      console.log('❌ Save error:', err);
      Alert.alert('Error saving invoice');
    }
  };

  const resetForm = () => {
    setSelectedCustomerId(null);
    setSelectedCategoryId(null);
    setSelectedItemId(null);
    setQuantity('');
    setPrice('');
  };

  // --- Render ---
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 30 }}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{ marginRight: 16 }}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Create Sale Invoice</Text>
      </View>

      {/* Customer Info */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Customer Info</Text>
        <Dropdown
          style={styles.dropdown}
          placeholder="Select Customer"
          placeholderStyle={{ color: Colors.gray_999 }}
          selectedTextStyle={{ color: Colors.black }}
          data={customers.map(c => ({
            label: `${c.name}${c.phone ? ` - ${c.phone}` : ''}`,
            value: c.id,
          }))}
          labelField="label"
          valueField="value"
          value={selectedCustomerId}
          onChange={item => setSelectedCustomerId(item.value)}
        />

        {/* Invoice Date */}
        <TouchableOpacity
          style={styles.input}
          onPress={() => setShowDatePicker(true)}
        >
          <Text style={styles.inputText}>{invoiceDate.toDateString()}</Text>
        </TouchableOpacity>

        <DatePicker
          modal
          open={showDatePicker}
          date={invoiceDate}
          mode="date"
          maximumDate={new Date()}
          onConfirm={date => {
            setShowDatePicker(false);
            setInvoiceDate(date);
          }}
          onCancel={() => setShowDatePicker(false)}
        />

        <TextInput
          style={[styles.input, { backgroundColor: Colors.lightGray }]}
          placeholder="Invoice Number"
          value={invoiceNumber}
          editable={false}
        />
      </View>

      {/* Item Info */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Item Info</Text>

        <Dropdown
          style={[styles.input, { marginBottom: 15 }]}
          placeholder="Select Category"
          placeholderStyle={{ color: Colors.gray_999 }}
          selectedTextStyle={{ color: Colors.black }}
          data={categories.map(c => ({ label: c.name, value: c.id }))}
          labelField="label"
          valueField="value"
          value={selectedCategoryId}
          onChange={item => setSelectedCategoryId(item.value)}
        />

        <Dropdown
          style={[styles.input, { marginBottom: 15 }]}
          placeholder="Select Item"
          placeholderStyle={{ color: Colors.gray_999 }}
          selectedTextStyle={{ color: Colors.black }}
          data={items.map(i => ({
            label: `${i.name} ($${i.price})`,
            value: i.id,
          }))}
          labelField="label"
          valueField="value"
          value={selectedItemId}
          onChange={item => setSelectedItemId(item.value)}
          disable={!selectedCategoryId || items.length === 0}
        />

        <TextInput
          style={styles.input}
          placeholder="Quantity"
          placeholderTextColor={Colors.gray_999}
          keyboardType="numeric"
          value={quantity}
          onChangeText={setQuantity}
        />

        <TextInput
          style={styles.input}
          placeholder="Price"
          placeholderTextColor={Colors.gray_999}
          keyboardType="numeric"
          value={price}
          onChangeText={setPrice}
        />

        {/* Calculations */}
        <View style={styles.amountBox}>
          <Text style={styles.amountLabel}>Subtotal:</Text>
          <Text style={styles.amountValue}>${extended.toFixed(2)}</Text>
        </View>
        <View style={styles.amountBox}>
          <Text style={styles.amountLabel}>VAT (15%):</Text>
          <Text style={styles.amountValue}>${vat.toFixed(2)}</Text>
        </View>
        <View style={styles.amountBox}>
          <Text style={styles.amountLabel}>Total Due:</Text>
          <Text style={styles.amountValue}>${total.toFixed(2)}</Text>
        </View>

        {/* Save Button */}
        <TouchableOpacity style={styles.addButton} onPress={saveInvoice}>
          <Text style={styles.addButtonText}>Save Invoice</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default CreateSaleInvoiceScreen;
