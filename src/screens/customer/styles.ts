import { Platform, StyleSheet } from 'react-native';
import Colors from '@common/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 16,
    marginTop: Platform.OS === 'ios' ? 80 : 20,
  },

  title: {
    fontSize: 22,
    fontWeight: '600',
    color: Colors.black,
    marginBottom: 16,
  },

  inputCard: {
    backgroundColor: Colors.lightGray,
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },

  input: {
    height: 45,
    borderColor: Colors.gray,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 12,
    color: Colors.black,
    backgroundColor: Colors.white,
  },

  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 45,
    borderRadius: 8,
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
    padding: 12,
    backgroundColor: Colors.white,
    borderRadius: 10,
    marginBottom: 12,
    shadowColor: Colors.black,
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },

  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.black,
  },

  itemSub: {
    fontSize: 14,
    color: Colors.gray_999,
    marginTop: 2,
  },

  actionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 12,
  },

  iconButton: {
    width: 35,
    height: 35,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },

  emptyText: {
    textAlign: 'center',
    color: Colors.gray_999,
    fontSize: 14,
    marginTop: 20,
  },
});

export default styles;
