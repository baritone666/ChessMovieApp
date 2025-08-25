
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CatalogScreen from './screens/CatalogScreen';
import ProductScreen from './screens/ProductScreen';
import CartScreen from './screens/CartScreen';
import { CartProvider } from './store/cart';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{ headerShadowVisible: false, title: 'ChessMovie' }}
        >
          <Stack.Screen name="Catalog" component={CatalogScreen} options={{ title: 'Каталог' }} />
          <Stack.Screen name="Product" component={ProductScreen} options={{ title: 'Товар' }} />
          <Stack.Screen name="Cart" component={CartScreen} options={{ title: 'Корзина' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </CartProvider>
  );
}
