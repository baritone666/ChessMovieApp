
import React, { useMemo } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { PRODUCTS } from '../data/products';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useCart } from '../store/cart';

export default function ProductScreen() {
  const route = useRoute<any>();
  const nav = useNavigation<any>();
  const { add } = useCart();
  const product = useMemo(() => PRODUCTS.find(p => p.id === route.params?.id), [route.params]);

  if (!product) return <View style={{ padding: 16 }}><Text>Товар не найден</Text></View>;

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Image source={{ uri: product.image }} style={s.img} />
      <Text style={s.title}>{product.title}</Text>
      {product.subtitle ? <Text style={s.sub}>{product.subtitle}</Text> : null}
      <Text style={s.price}>{product.price.toLocaleString('ru-RU')} ₽</Text>
      <Text style={s.desc}>{product.description}</Text>

      <View style={{ height: 12 }} />
      <TouchableOpacity style={s.btn} onPress={() => add(product, 1)}>
        <Text style={s.btnTxt}>Добавить в корзину</Text>
      </TouchableOpacity>
      <View style={{ height: 8 }} />
      <TouchableOpacity onPress={() => nav.navigate('Cart')}>
        <Text style={{ color: '#2563eb', fontWeight: '600' }}>Перейти к оформлению →</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
const s = StyleSheet.create({
  img: { height: 280, borderRadius: 12, marginBottom: 12 },
  title: { fontWeight: '800', fontSize: 20 },
  sub: { color: '#6b7280', marginTop: 4 },
  price: { fontWeight: '800', fontSize: 18, marginTop: 8 },
  desc: { marginTop: 12, lineHeight: 20, color: '#374151' },
  btn: { backgroundColor: '#111827', padding: 14, borderRadius: 12, alignItems: 'center' },
  btnTxt: { color: '#fff', fontWeight: '700' },
});
