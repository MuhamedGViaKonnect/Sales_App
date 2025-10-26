import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import SQLite from 'react-native-sqlite-storage';
import Ionicons from 'react-native-vector-icons/Ionicons';
import styles from './styles';
import Colors from '@common/colors';

SQLite.enablePromise(true);

type Customer = { id: number; name: string; phone: string; email?: string };

const CustomerScreen = () => {
  const [db, setDb] = useState<SQLite.SQLiteDatabase | null>(null);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);

  // 🔹 فتح قاعدة البيانات وتحميل العملاء
  useEffect(() => {
    const initDB = async () => {
      const dbConnection = await SQLite.openDatabase({
        name: 'inventory.db',
        location: 'default',
      });
      setDb(dbConnection);
      await dbConnection.executeSql(`
        CREATE TABLE IF NOT EXISTS customers (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          phone TEXT NOT NULL,
          email TEXT
        );
      `);
      loadCustomers(dbConnection);
    };
    initDB();
  }, []);

  // تحميل العملاء من قاعدة البيانات
  const loadCustomers = async (database: SQLite.SQLiteDatabase) => {
    const results = await database.executeSql(
      'SELECT * FROM customers ORDER BY id DESC',
    );
    const rows = results[0].rows;
    const temp: Customer[] = [];
    for (let i = 0; i < rows.length; i++) temp.push(rows.item(i));
    setCustomers(temp);
  };

  // إضافة عميل جديد
  const addCustomer = async () => {
    if (!name.trim() || !phone.trim())
      return Alert.alert('Please fill all required fields');
    if (!db) return;

    await db.executeSql(
      'INSERT INTO customers (name, phone, email) VALUES (?, ?, ?);',
      [name.trim(), phone.trim(), email.trim()],
    );
    clearForm();
    loadCustomers(db);
  };

  // تعديل عميل موجود
  const updateCustomer = async () => {
    if (!db || !editingId) return;
    await db.executeSql(
      'UPDATE customers SET name = ?, phone = ?, email = ? WHERE id = ?;',
      [name.trim(), phone.trim(), email.trim(), editingId],
    );
    clearForm();
    loadCustomers(db);
  };

  // حذف عميل
  const deleteCustomer = async (id: number) => {
    if (!db) return;
    Alert.alert(
      'Delete Customer',
      'Are you sure you want to delete this customer?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Yes, Delete',
          style: 'destructive',
          onPress: async () => {
            await db.executeSql('DELETE FROM customers WHERE id = ?;', [id]);
            loadCustomers(db);
          },
        },
      ],
    );
  };

  const clearForm = () => {
    setName('');
    setPhone('');
    setEmail('');
    setEditingId(null);
  };

  // واجهة المستخدم
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Text style={styles.title}>Manage Customers</Text>

      {/* Form لإضافة / تعديل العملاء */}
      <View style={styles.inputCard}>
        <TextInput
          style={styles.input}
          placeholder="Name"
          placeholderTextColor={Colors.gray_999}
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Phone"
          placeholderTextColor={Colors.gray_999}
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />
        <TextInput
          style={styles.input}
          placeholder="Email (optional)"
          placeholderTextColor={Colors.gray_999}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <TouchableOpacity
          style={[
            styles.addButton,
            { backgroundColor: editingId ? Colors.scondary : Colors.primary },
          ]}
          onPress={editingId ? updateCustomer : addCustomer}
        >
          <Ionicons
            name={editingId ? 'checkmark' : 'add'}
            size={22}
            color={Colors.white}
          />
          <Text style={styles.addButtonText}>
            {editingId ? 'Update Customer' : 'Add Customer'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* قائمة العملاء */}
      <FlatList
        data={customers}
        keyExtractor={item => item.id.toString()}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No customers yet. Add your first one!
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemSub}>
                {item.phone} {item.email ? `· ${item.email}` : ''}
              </Text>
            </View>

            <View style={styles.actionContainer}>
              <TouchableOpacity
                style={[styles.iconButton, { backgroundColor: Colors.primary }]}
                onPress={() => {
                  setName(item.name);
                  setPhone(item.phone);
                  setEmail(item.email || '');
                  setEditingId(item.id);
                }}
              >
                <Ionicons
                  name="create-outline"
                  size={18}
                  color={Colors.white}
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.iconButton, { backgroundColor: Colors.red }]}
                onPress={() => deleteCustomer(item.id)}
              >
                <Ionicons name="trash-outline" size={18} color={Colors.white} />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </KeyboardAvoidingView>
  );
};

export default CustomerScreen;
