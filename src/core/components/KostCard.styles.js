import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // Varian list: gambar di kiri, info di kanan.
  listCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    marginBottom: 15,
    overflow: 'hidden',
    elevation: 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  listImage: {
    width: 110,
    height: 115,
  },
  listInfo: {
    flex: 1,
    padding: 11,
  },

  // Varian compact: gambar di atas, info di bawah.
  compactCard: {
    width: 220,
    backgroundColor: 'white',
    borderRadius: 15,
    overflow: 'hidden',
    marginRight: 13,
    elevation: 3,
    marginBottom: 5,
  },
  compactImage: {
    width: '100%',
    height: 140,
  },
  compactInfo: {
    padding: 12,
  },

  month: {
    color: '#888',
    fontSize: 10,
    fontWeight: 'normal',
  },
  favoriteButton: {
    position: 'absolute',
    right: 12,
    top: 10,
    backgroundColor: 'white',
    borderRadius: 20,
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
