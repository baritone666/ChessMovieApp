
import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useCart } from '../store/cart';

export default function CartScreen() {
  const { items, total, remove, clear } = useCart();

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList
        data={items}
        keyExtractor={(it) => it.product.id}
        ListEmptyComponent={<Text>Корзина пуста</Text>}
        renderItem={({ item }) => (
          <View style={s.row}>
            <Text style={{ flex: 1, fontWeight: '600' }}>{item.product.title}</Text>
            <Text style={{ marginRight: 8 }}>×{item.qty}</Text>
            <Text style={{ width: 90, textAlign: 'right' }}>
              {(item.product.price * item.qty).toLocaleString('ru-RU')} ₽
            </Text>
            <TouchableOpacity onPress={() => remove(item.product.id)}>
              <Text style={{ color: '#ef4444', marginLeft: 10 }}>Убрать</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      <View style={{ borderTopWidth: 1, borderColor: '#e5e7eb', paddingTop: 12 }}>
        <Text style={{ fontWeight: '800', fontSize: 18 }}>Итого: {total.toLocaleString('ru-RU')} ₽</Text>
        <View style={{ height: 10 }} />
        <TouchableOpacity style={s.btn} onPress={() => { clear(); alert('Спасибо! Заказ оформим в следующей версии.'); }}>
          <Text style={s.btnTxt}>Оформить заказ</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  btn: { backgroundColor: '#16a34a', padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 8 },
  btnTxt: { color: '#fff', fontWeight: '700' },
});
