import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { useAuthStore } from '../store/authStore';
import { apiService } from '../services/api';

export default function ProfileScreen() {
  const { user, logout } = useAuthStore();
  const [isUpdating, setIsUpdating] = useState(false);
  const [currentStatus, setCurrentStatus] = useState<'available' | 'busy' | 'offline'>('available');

  const updateStatus = async (status: 'available' | 'busy' | 'offline') => {
    setIsUpdating(true);
    const response = await apiService.updateCourierStatus(status);

    if (response.success) {
      setCurrentStatus(status);
      Alert.alert('Basarili', 'Demo kurye durumu guncellendi');
    } else {
      Alert.alert('Hata', response.error || 'Durum guncellenemedi');
    }

    setIsUpdating(false);
  };

  const handleResetDemo = () => {
    logout();
    setCurrentStatus('available');
    Alert.alert('Demo yenilendi', 'Demo kullanici bilgileri varsayilan haline getirildi.');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user?.name?.charAt(0)?.toUpperCase() || 'D'}</Text>
        </View>
        <Text style={styles.name}>{user?.name || 'Demo Kurye'}</Text>
        <Text style={styles.email}>{user?.email || 'demo@kuryeapp.local'}</Text>
        <Text style={styles.role}>Demo kurye hesabi</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Durum Guncelleme</Text>
        <Text style={styles.sectionSubtitle}>Mevcut durum: {currentStatus}</Text>
        <View style={styles.row}>
          <TouchableOpacity
            style={[styles.statusButton, styles.availableButton]}
            onPress={() => updateStatus('available')}
            disabled={isUpdating}
          >
            <Text style={styles.statusText}>Musait</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.statusButton, styles.busyButton]}
            onPress={() => updateStatus('busy')}
            disabled={isUpdating}
          >
            <Text style={styles.statusText}>Mesgul</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.statusButton, styles.offlineButton]}
            onPress={() => updateStatus('offline')}
            disabled={isUpdating}
          >
            <Text style={styles.statusText}>Cevrimdisi</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Iletisim Bilgileri</Text>
        <Text style={styles.infoLabel}>Telefon</Text>
        <Text style={styles.infoValue}>{user?.phone || 'Belirtilmemis'}</Text>
        <Text style={styles.infoLabel}>Rol</Text>
        <Text style={styles.infoValue}>{user?.role || 'courier'}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Demo Notu</Text>
        <Text style={styles.infoValue}>
          Bu profil ekrani gercek auth yerine local demo kullanici ile calisiyor.
        </Text>
      </View>

      <View style={styles.section}>
        <TouchableOpacity style={styles.resetButton} onPress={handleResetDemo}>
          <Text style={styles.resetText}>Demo kullaniciyi sifirla</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#007AFF',
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 20,
  },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  email: {
    marginTop: 6,
    fontSize: 16,
    color: '#E3F2FD',
  },
  role: {
    marginTop: 10,
    fontSize: 13,
    color: '#fff',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  section: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statusButton: {
    flex: 1,
    paddingVertical: 12,
    marginHorizontal: 4,
    borderRadius: 10,
    alignItems: 'center',
  },
  availableButton: {
    backgroundColor: '#34C759',
  },
  busyButton: {
    backgroundColor: '#FF9500',
  },
  offlineButton: {
    backgroundColor: '#FF3B30',
  },
  statusText: {
    color: '#fff',
    fontWeight: '600',
  },
  infoLabel: {
    fontSize: 13,
    color: '#666',
    marginTop: 10,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 15,
    color: '#222',
    lineHeight: 22,
  },
  resetButton: {
    backgroundColor: '#222',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  resetText: {
    color: '#fff',
    fontWeight: '600',
  },
});
