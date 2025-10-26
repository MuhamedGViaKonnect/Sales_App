import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Alert,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import SQLite from 'react-native-sqlite-storage';
import Ionicons from 'react-native-vector-icons/Ionicons';
import styles from './styles';
import Colors from '@common/colors';
import { useNavigation } from '@react-navigation/native';

SQLite.enablePromise(true);

const CategoryScreen = () => {
  const navigation = useNavigation();
  const [db, setDb] = useState<SQLite.SQLiteDatabase | null>(null);
  const [categories, setCategories] = useState<{ id: number; name: string }[]>(
    [],
  );
  const [name, setName] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);

  // فتح قاعدة البيانات
  useEffect(() => {
    const initDB = async () => {
      const dbConnection = await SQLite.openDatabase({
        name: 'inventory.db',
        location: 'default',
      });
      setDb(dbConnection);
      await dbConnection.executeSql(`
        CREATE TABLE IF NOT EXISTS categories (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL
        );
      `);
      loadCategories(dbConnection);
    };
    initDB();
  }, []);

  // تحميل الفئات
  const loadCategories = async (database: SQLite.SQLiteDatabase) => {
    const results = await database.executeSql(
      'SELECT * FROM categories ORDER BY id DESC',
    );
    const rows = results[0].rows;
    const temp: { id: number; name: string }[] = [];
    for (let i = 0; i < rows.length; i++) temp.push(rows.item(i));
    setCategories(temp);
  };

  // إضافة فئة
  const addCategory = async () => {
    if (!name.trim()) return Alert.alert('Enter a category name');
    if (!db) return;

    await db.executeSql('INSERT INTO categories (name) VALUES (?);', [
      name.trim(),
    ]);
    setName('');
    loadCategories(db);
  };

  // تعديل فئة
  const updateCategory = async () => {
    if (!db || !editingId) return;
    await db.executeSql('UPDATE categories SET name = ? WHERE id = ?;', [
      name.trim(),
      editingId,
    ]);
    setEditingId(null);
    setName('');
    loadCategories(db);
  };

  // حذف فئة
  const deleteCategory = async (id: number) => {
    if (!db) return;
    Alert.alert(
      'Delete Category',
      'Are you sure you want to delete this category?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Yes, Delete',
          style: 'destructive',
          onPress: async () => {
            await db.executeSql('DELETE FROM categories WHERE id = ?;', [id]);
            loadCategories(db);
          },
        },
      ],
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={{
          paddingHorizontal: 5,
          marginBottom: 10,
        }}
      >
        <Ionicons name="arrow-back" size={24} color={Colors.black} />{' '}
      </TouchableOpacity>
      <Text style={styles.title}> Manage Categories</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter category name"
          placeholderTextColor={Colors.gray_999}
          value={name}
          onChangeText={setName}
        />
        <TouchableOpacity
          style={[
            styles.addButton,
            { backgroundColor: editingId ? Colors.scondary : Colors.primary },
          ]}
          onPress={editingId ? updateCategory : addCategory}
        >
          <Ionicons
            name={editingId ? 'checkmark' : 'add'}
            size={22}
            color={Colors.white}
          />
          <Text style={styles.addButtonText}>
            {editingId ? 'Update' : 'Add'}
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={categories}
        keyExtractor={item => item.id.toString()}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No categories found. Add your first one!
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.categoryName}>{item.name}</Text>
            </View>

            <View style={styles.actionContainer}>
              <TouchableOpacity
                style={[styles.iconButton, { backgroundColor: Colors.primary }]}
                onPress={() => {
                  setName(item.name);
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
                onPress={() => deleteCategory(item.id)}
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

export default CategoryScreen;
