
import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { PRODUCTS } from '../data/products';
import { useCart } from '../store/cart';
import { useNavigation } from '@react-navigation/native';

export default function CatalogScreen() {
  const nav = useNavigation<any>();
  const { add } = useCart();

  return (
    <FlatList
      contentContainerStyle={{ padding: 16 }}
      data={PRODUCTS}
      keyExtractor={(it) => it.id}
      renderItem={({ item }) => (
        <View style={s.card}>
          <TouchableOpacity onPress={() => nav.navigate('Product', { id: item.id })}>
            <Image source={{ uri: item.image }} style={s.img} />
            <Text style={s.title}>{item.title}</Text>
            {item.subtitle ? <Text style={s.sub}>{item.subtitle}</Text> : null}
          </TouchableOpacity>
          <View style={s.row}>
            <Text style={s.price}>{item.price.toLocaleString('ru-RU')} ₽</Text>
            <TouchableOpacity style={s.btn} onPress={() => add(item, 1)}>
              <Text style={s.btnTxt}>В корзину</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
      ListHeaderComponent={
        <View style={{ paddingBottom: 8 }}>
          <TouchableOpacity onPress={() => nav.navigate('Cart')}>
            <Text style={{ color: '#2563eb', fontWeight: '600' }}>Перейти в корзину →</Text>
          </TouchableOpacity>
        </View>
      }
    />
  );
}

const s = StyleSheet.create({
  card: { marginBottom: 16, borderRadius: 12, backgroundColor: '#fff', elevation: 2, overflow: 'hidden' },
  img: { height: 180, width: '100%' },
  title: { fontWeight: '700', fontSize: 16, marginTop: 8, paddingHorizontal: 12 },
  sub: { color: '#6b7280', paddingHorizontal: 12, marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 12 },
  price: { fontWeight: '800', fontSize: 16 },
  btn: { backgroundColor: '#111827', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8 },
  btnTxt: { color: '#fff', fontWeight: '600' },
});
