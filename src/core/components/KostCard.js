import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { useApp } from '../state/AppContext';
import useOpenKost from '../hooks/useOpenKost';
import { formatPrice } from '../utils/format';
import { commonStyles } from '../styles/common';
import HeartIcon from './HeartIcon';
import { styles } from './KostCard.styles';

// Dua bentuk kartu kost dengan isi yang sama, hanya beda tata letak:
// - list    : gambar di kiri, ada tombol favorit (dipakai di daftar ke bawah)
// - compact : gambar di atas, tanpa tombol favorit (dipakai di daftar geser samping)
const VARIANTS = {
  list: {
    card: styles.listCard,
    image: styles.listImage,
    info: styles.listInfo,
    activeOpacity: 0.85,
    singleLine: false,
    showFavorite: true,
    showMonth: true,
  },
  compact: {
    card: styles.compactCard,
    image: styles.compactImage,
    info: styles.compactInfo,
    activeOpacity: 0.2,
    singleLine: true,
    showFavorite: false,
    showMonth: false,
  },
};

export default function KostCard({ item, variant = 'list' }) {
  const { favorites, toggleFavorite } = useApp();
  const openKost = useOpenKost();
  const config = VARIANTS[variant] ?? VARIANTS.list;
  const lines = config.singleLine ? 1 : undefined;

  return (
    <TouchableOpacity
      style={config.card}
      onPress={() => openKost(item)}
      activeOpacity={config.activeOpacity}
    >
      <Image source={{ uri: item.image }} style={config.image} />
      <View style={config.info}>
        <View>
          <Text style={commonStyles.kostName} numberOfLines={lines}>{item.name}</Text>
        </View>
        <Text style={commonStyles.rating}>★ {item.rating}</Text>
        <Text style={commonStyles.location} numberOfLines={lines}>📍 {item.location}</Text>
        <Text style={commonStyles.price}>
          {formatPrice(item.price)}
          {config.showMonth && <Text style={styles.month}> / bulan</Text>}
        </Text>
      </View>
      {config.showFavorite && (
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={() => toggleFavorite(item.id)}
        >
          <HeartIcon filled={favorites.includes(item.id)} />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
}
