import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useOrderStore } from '../store/orderStore';
import { apiService } from '../services/api';
import { Order } from '../types';

type RootStackParamList = {
  Orders: undefined;
  OrderDetail: { orderId: string };
};

type OrdersScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Orders'>;

export default function OrdersScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const navigation = useNavigation<OrdersScreenNavigationProp>();
  const { orders, setOrders, setLoading, isLoading, setError } = useOrderStore();

  const fetchOrders = async () => {
    setLoading(true);
    const response = await apiService.getOrders();
    if (response.success && response.data) {
      setOrders(response.data);
      setError(null);
    } else {
      setError(response.error || 'Siparisler alinamadi');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchOrders();
    setRefreshing(false);
  };

  const renderOrderItem = ({ item }: { item: Order }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('OrderDetail', { orderId: item.id })}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.code}>{item.referenceCode || item.id}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{item.status}</Text>
        </View>
      </View>
      <Text style={styles.address}>{item.deliveryAddress}</Text>
      <Text style={styles.meta}>Kaynak: {item.sourcePlatform || 'trendyol'}</Text>
      {!!item.addressNote && (
        <Text style={styles.note} numberOfLines={2}>
          Not: {item.addressNote}
        </Text>
      )}
      <Text style={styles.time}>
        {new Date(item.createdAt).toLocaleString('tr-TR')}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Siparisler</Text>
        <Text style={styles.subtitle}>
          Bu listede sadece minimum gerekli teslimat verileri tutulur.
        </Text>
      </View>

      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={renderOrderItem}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>
              {isLoading ? 'Siparisler yukleniyor...' : 'Henüz siparis yok'}
            </Text>
            <Text style={styles.emptyText}>
              Yeni siparisi "Siparis Olustur" sekmesinden kaydedebilirsin.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    paddingTop: 54,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222',
  },
  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  listContent: {
    flexGrow: 1,
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  code: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111',
  },
  badge: {
    backgroundColor: '#EEF5FF',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  badgeText: {
    color: '#007AFF',
    fontSize: 12,
    fontWeight: '700',
  },
  address: {
    fontSize: 15,
    lineHeight: 22,
    color: '#222',
    marginBottom: 8,
  },
  meta: {
    fontSize: 13,
    color: '#666',
    marginBottom: 6,
  },
  note: {
    fontSize: 13,
    color: '#555',
    lineHeight: 20,
    marginBottom: 8,
  },
  time: {
    fontSize: 12,
    color: '#8a8a8a',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    textAlign: 'center',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#666',
    textAlign: 'center',
  },
});
