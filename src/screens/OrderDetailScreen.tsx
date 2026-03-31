import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { apiService } from '../services/api';
import { Order } from '../types';

type RootStackParamList = {
  OrderDetail: { orderId: string };
};

type OrderDetailScreenRouteProp = RouteProp<RootStackParamList, 'OrderDetail'>;
type OrderDetailScreenNavigationProp = StackNavigationProp<RootStackParamList, 'OrderDetail'>;

interface Props {
  route: OrderDetailScreenRouteProp;
  navigation: OrderDetailScreenNavigationProp;
}

export default function OrderDetailScreen({ route }: Props) {
  const { orderId } = route.params;
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const response = await apiService.getOrderById(orderId);
      if (response.success && response.data) {
        setOrder(response.data);
      }
      setIsLoading(false);
    };

    load();
  }, [orderId]);

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.helper}>Siparis detayi yukleniyor...</Text>
      </View>
    );
  }

  if (!order) {
    return (
      <View style={styles.centered}>
        <Text style={styles.helper}>Siparis bulunamadi.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.code}>{order.referenceCode || order.id}</Text>
        <Text style={styles.status}>{order.status}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Teslimat Adresi</Text>
        <Text style={styles.body}>{order.deliveryAddress}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Kaynak Bilgisi</Text>
        <Text style={styles.meta}>Platform: {order.sourcePlatform || 'trendyol'}</Text>
        <Text style={styles.meta}>
          Olusturulma: {new Date(order.createdAt).toLocaleString('tr-TR')}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Adres Notu</Text>
        <Text style={styles.body}>{order.addressNote || 'Ek adres notu girilmedi.'}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Konum</Text>
        <Text style={styles.body}>
          {order.pickupLocation
            ? `${order.pickupLocation.latitude}, ${order.pickupLocation.longitude}`
            : 'Konum bilgisi kaydedilmedi.'}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>KVKK Notu</Text>
        <Text style={styles.note}>
          Bu kayitta sadece siparis kodu, teslimat adresi, istege bagli konum ve adres notu tutulur.
          Telefon numarasi tutulmaz.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 16,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 24,
  },
  helper: {
    marginTop: 12,
    color: '#666',
    fontSize: 15,
  },
  hero: {
    backgroundColor: '#007AFF',
    borderRadius: 16,
    padding: 20,
    marginTop: 8,
  },
  code: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  status: {
    color: '#E9F3FF',
    fontSize: 14,
    fontWeight: '600',
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginTop: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#222',
    marginBottom: 10,
  },
  body: {
    fontSize: 15,
    color: '#333',
    lineHeight: 22,
  },
  meta: {
    fontSize: 14,
    color: '#444',
    lineHeight: 22,
  },
  note: {
    fontSize: 14,
    lineHeight: 22,
    color: '#666',
  },
});
