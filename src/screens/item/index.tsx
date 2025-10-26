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
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import screenNames from '@navigation/screenNames';

SQLite.enablePromise(true);

type Category = { id: number; name: string };
type Item = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  category_id: number;
  category_name?: string;
};

const ItemScreen = () => {
  const [db, setDb] = useState<SQLite.SQLiteDatabase | null>(null);
  const [totalStock, setTotalStock] = useState(0);
  const [categories, setCategories] = useState<Category[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const navigation = useNavigation<any>();

  useFocusEffect(
    React.useCallback(() => {
      if (db) {
        loadCategories(db);
      }
    }, [db]),
  );
  // 🔹 فتح القاعدة وتحميل البيانات
  useEffect(() => {
    const initDB = async () => {
      const dbConn = await SQLite.openDatabase({
        name: 'inventory.db',
        location: 'default',
      });
      setDb(dbConn);
      await dbConn.executeSql(`
        CREATE TABLE IF NOT EXISTS items (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          category_id INTEGER,
          price REAL,
          quantity INTEGER,
          FOREIGN KEY (category_id) REFERENCES categories(id)
        );
      `);
      loadCategories(dbConn);
      loadItems(dbConn);
    };
    initDB();
  }, []);

  // تحميل الفئات
  const loadCategories = async (database: SQLite.SQLiteDatabase) => {
    const results = await database.executeSql(
      'SELECT * FROM categories ORDER BY name ASC',
    );
    const rows = results[0].rows;
    const temp: Category[] = [];
    for (let i = 0; i < rows.length; i++) temp.push(rows.item(i));
    setCategories(temp);
    setSelectedCategory(null);
  };

  // تحميل الأصناف
  const loadItems = async (database: SQLite.SQLiteDatabase) => {
    const results = await database.executeSql(`
    SELECT items.*, categories.name AS category_name 
    FROM items 
    LEFT JOIN categories ON items.category_id = categories.id
    ORDER BY items.id DESC;
  `);
    const rows = results[0].rows;
    const temp: any[] = [];
    let total = 0;

    for (let i = 0; i < rows.length; i++) {
      const item = rows.item(i);
      temp.push(item);
      total += item.quantity || 0;
    }

    setItems(temp);
    setTotalStock(total); // ✅ تحديث الكمية الكلية
  };

  // إضافة صنف
  const addItem = async () => {
    if (!name.trim() || !price || !quantity || !selectedCategory)
      return Alert.alert('Please fill all fields');
    if (!db) return;

    await db.executeSql(
      'INSERT INTO items (name, category_id, price, quantity) VALUES (?, ?, ?, ?);',
      [name.trim(), selectedCategory, parseFloat(price), parseInt(quantity)],
    );

    clearForm();
    loadItems(db);
  };

  // تعديل صنف
  const updateItem = async () => {
    if (!db || !editingId) return;
    await db.executeSql(
      'UPDATE items SET name = ?, category_id = ?, price = ?, quantity = ? WHERE id = ?;',
      [
        name.trim(),
        selectedCategory,
        parseFloat(price),
        parseInt(quantity),
        editingId,
      ],
    );
    clearForm();
    loadItems(db);
  };

  // حذف صنف
  const deleteItem = async (id: number) => {
    if (!db) return;
    Alert.alert('Delete Item', 'Are you sure you want to delete this item?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Yes, Delete',
        style: 'destructive',
        onPress: async () => {
          await db.executeSql('DELETE FROM items WHERE id = ?;', [id]);
          loadItems(db);
        },
      },
    ]);
  };

  const clearForm = () => {
    setName('');
    setPrice('');
    setQuantity('');
    setSelectedCategory(null);
    setEditingId(null);
  };

  // واجهة المستخدم
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{ paddingHorizontal: 5, marginVertical: 5 }}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.black} />
        </TouchableOpacity>
      </View>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Manage Items</Text>
        <View style={styles.stockBox}>
          <Text style={styles.stockLabel}>Stock:</Text>
          <Text style={styles.stockValue}>{totalStock}</Text>
        </View>
      </View>

      {/* الإدخال */}
      <View style={styles.inputCard}>
        <TextInput
          style={styles.input}
          placeholder="Item name"
          placeholderTextColor={Colors.gray_999}
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Price"
          keyboardType="decimal-pad"
          placeholderTextColor={Colors.gray_999}
          value={price}
          onChangeText={setPrice}
        />
        <TextInput
          style={styles.input}
          placeholder="Quantity"
          keyboardType="number-pad"
          placeholderTextColor={Colors.gray_999}
          value={quantity}
          onChangeText={setQuantity}
        />

        {/* Dropdown بسيط للفئة */}
        <View style={styles.dropdown}>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={categories}
            keyExtractor={item => item.id.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.categoryChip,
                  selectedCategory === item.id && styles.categoryChipSelected,
                ]}
                onPress={() => setSelectedCategory(item.id)}
              >
                <Text
                  style={[
                    styles.categoryChipText,
                    selectedCategory === item.id &&
                      styles.categoryChipTextSelected,
                  ]}
                >
                  {item.name}
                </Text>
              </TouchableOpacity>
            )}
          />
          <TouchableOpacity
            style={[
              styles.categoryChip,
              {
                backgroundColor: Colors.scondary,
                marginLeft: 8,
                marginTop: 16,
                alignSelf: 'center',
              },
            ]}
            onPress={() => navigation.navigate(screenNames.Category)}
          >
            <Text style={[styles.categoryChipText, { color: Colors.white }]}>
              add category
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[
            styles.addButton,
            { backgroundColor: editingId ? Colors.scondary : Colors.primary },
          ]}
          onPress={editingId ? updateItem : addItem}
        >
          <Ionicons
            name={editingId ? 'checkmark' : 'add'}
            size={22}
            color={Colors.white}
          />
          <Text style={styles.addButtonText}>
            {editingId ? 'Update Item' : 'Add Item'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* قائمة الأصناف */}
      <FlatList
        data={items}
        keyExtractor={item => item.id.toString()}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No items yet. Add your first item!
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemSub}>
                {item.category_name || 'Uncategorized'} · {item.price} $ · Qty:{' '}
                {item.quantity}
              </Text>
            </View>

            <View style={styles.actionContainer}>
              <TouchableOpacity
                style={[styles.iconButton, { backgroundColor: Colors.primary }]}
                onPress={() => {
                  setName(item.name);
                  setPrice(String(item.price));
                  setQuantity(String(item.quantity));
                  setSelectedCategory(item.category_id);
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
                onPress={() => deleteItem(item.id)}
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

export default ItemScreen;
