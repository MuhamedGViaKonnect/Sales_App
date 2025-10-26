import { Platform, StyleSheet } from 'react-native';
import Colors from '@common/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white, // خلفية الصفحة بيضاء
    padding: 16,
    marginTop: Platform.OS === 'ios' ? 80 : 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  stockBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.lightGray,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  stockLabel: {
    fontSize: 14,
    color: Colors.gray_999,
    marginRight: 4,
  },
  stockValue: {
    fontSize: 15,
    fontWeight: 'bold',
    color: Colors.primary,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    color: Colors.black, // عنوان واضح
  },

  inputCard: {
    backgroundColor: Colors.lightGray, // خلفية فاتحة للكروت
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },

  input: {
    height: 45,
    borderWidth: 1,
    borderColor: Colors.gray_999, // حدود واضحة
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 12,
    color: Colors.black, // النصوص واضحة
    fontSize: 16,
  },

  dropdown: {
    marginVertical: 12,
  },

  dropdownLabel: {
    fontSize: 14,
    marginBottom: 8,
    color: Colors.black,
    fontWeight: '500',
  },

  categoryChip: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: Colors.gray_999, // لون رمادي للخيار غير المحدد
    marginRight: 8,
  },

  categoryChipSelected: {
    backgroundColor: Colors.primary, // أزرق للخيار المحدد
  },

  categoryChipText: {
    color: Colors.white, // نص أبيض للخيار غير المحدد
  },

  categoryChipTextSelected: {
    color: Colors.white, // نص أبيض للخيار المحدد
    fontWeight: '600',
  },

  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 10,
    backgroundColor: Colors.primary, // زر أزرق واضح
  },

  addButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white, // خلفية بيضاء للكروت
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.gray_999, // فاصل بين الكروت
  },

  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.black,
  },

  itemSub: {
    fontSize: 14,
    color: Colors.gray, // نصوص فرعية رمادي غامق
    marginTop: 4,
  },

  actionContainer: {
    flexDirection: 'row',
    marginLeft: 12,
  },

  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },

  emptyText: {
    textAlign: 'center',
    color: Colors.gray_999,
    fontSize: 16,
    marginTop: 20,
  },
});

export default styles;
