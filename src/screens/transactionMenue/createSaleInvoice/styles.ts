import { Platform, StyleSheet } from 'react-native';
import Colors from '@common/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 16,
    paddingTop: Platform.OS === 'ios' ? 80 : 20,
  },

  // --- Header ---
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderColor: Colors.gray,
    marginBottom: 16,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.black,
    marginRight: 40, // for back button spacing
  },

  // --- Card ---
  card: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.black,
    marginBottom: 12,
  },

  // --- Inputs & Dropdowns ---
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: Colors.lightGray,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 12,
    color: Colors.black,
    fontSize: 14,
    backgroundColor: Colors.white,
    justifyContent: 'center',
  },
  inputText: {
    fontSize: 14,
    color: Colors.black,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: Colors.lightGray,
    borderRadius: 8,
    marginBottom: 12,
    overflow: 'hidden',
    backgroundColor: Colors.white,
  },
  pickerIOS: {
    height: 150,
    color: Colors.black,
  },
  pickerAndroid: {
    height: 50,
    color: Colors.black,
    backgroundColor: Colors.white,
  },

  // --- Calculations ---
  amountBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 4,
  },
  amountLabel: {
    fontSize: 14,
    color: Colors.gray_999,
  },
  amountValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.black,
  },

  // --- Button ---
  addButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 16,
  },
  addButtonText: {
    color: Colors.white,
    fontWeight: '600',
    fontSize: 15,
  },

  // --- Dropdown specific (optional reuse) ---
  dropdown: {
    height: 50,
    borderWidth: 1,
    borderColor: Colors.lightGray,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 15,
    backgroundColor: Colors.white,
    justifyContent: 'center',
  },
});

export default styles;
