import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  TextInput,
  ScrollView,
} from 'react-native';
import MapView, { Circle, Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import * as Location from 'expo-location';
import { apiService } from '../services/api';
import { CourierAvailability, Location as LocationType } from '../types';

function todayString() {
  return new Date().toISOString().slice(0, 10);
}

function timeAfter(minutesToAdd: number) {
  const now = new Date(Date.now() + minutesToAdd * 60000);
  return now.toTimeString().slice(0, 5);
}

export default function MapScreen() {
  const [currentLocation, setCurrentLocation] = useState<LocationType | null>(null);
  const [locationPermission, setLocationPermission] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [availabilities, setAvailabilities] = useState<CourierAvailability[]>([]);
  const [form, setForm] = useState({
    courierName: 'Demo Kurye',
    date: todayString(),
    startTime: timeAfter(20),
    endTime: timeAfter(80),
    radiusKm: '3',
    notes: '',
  });

  const requestLocationPermission = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setLocationPermission(status === 'granted');

      if (status === 'granted') {
        const location = await Location.getCurrentPositionAsync({});
        setCurrentLocation({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        });
      }
    } catch (error) {
      Alert.alert('Hata', 'Konum izni alinirken bir sorun olustu.');
    } finally {
      setIsLoading(false);
    }
  };

  const loadAvailabilities = async () => {
    const response = await apiService.getCourierAvailabilities();
    if (response.success && response.data) {
      setAvailabilities(response.data);
    }
  };

  useEffect(() => {
    requestLocationPermission();
    loadAvailabilities();
  }, []);

  const saveAvailability = async () => {
    if (!currentLocation) {
      Alert.alert('Konum gerekli', 'Önce mevcut konumun alınması gerekiyor.');
      return;
    }

    const radiusKm = Number(form.radiusKm);
    if (!Number.isFinite(radiusKm) || radiusKm <= 0) {
      Alert.alert('Hata', 'Geçerli bir yarıçap gir.');
      return;
    }

    setIsSaving(true);
    const response = await apiService.createCourierAvailability({
      courierName: form.courierName.trim() || 'Demo Kurye',
      centerLat: currentLocation.latitude,
      centerLng: currentLocation.longitude,
      radiusKm,
      date: form.date,
      startTime: form.startTime,
      endTime: form.endTime,
      notes: form.notes.trim() || undefined,
    });
    setIsSaving(false);

    if (!response.success || !response.data) {
      Alert.alert('Hata', response.error || 'Hizmet alani kaydedilemedi.');
      return;
    }

    setAvailabilities((prev) => [response.data!, ...prev]);
    Alert.alert('Basarili', 'Müsaitlik ve hizmet alanı kaydedildi.');
  };

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.helperText}>Harita hazırlanıyor...</Text>
      </View>
    );
  }

  if (!locationPermission || !currentLocation) {
    return (
      <View style={styles.centered}>
        <Text style={styles.title}>Konum izni gerekli</Text>
        <Text style={styles.helperText}>
          Hizmet alanını konumuna göre çizebilmek için konum izni gerekli.
        </Text>
        <TouchableOpacity style={styles.primaryButton} onPress={requestLocationPermission}>
          <Text style={styles.primaryButtonText}>Tekrar dene</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <MapView
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        initialRegion={{
          latitude: currentLocation.latitude,
          longitude: currentLocation.longitude,
          latitudeDelta: 0.08,
          longitudeDelta: 0.08,
        }}
        showsUserLocation
        showsMyLocationButton
      >
        <Marker
          coordinate={{
            latitude: currentLocation.latitude,
            longitude: currentLocation.longitude,
          }}
          title="Mevcut konum"
          description="Hizmet alanı merkezi"
        />

        <Circle
          center={{
            latitude: currentLocation.latitude,
            longitude: currentLocation.longitude,
          }}
          radius={Number(form.radiusKm || '0') * 1000}
          strokeColor="rgba(0,122,255,0.8)"
          fillColor="rgba(0,122,255,0.15)"
        />

        {availabilities.map((item) =>
          item.centerLat != null && item.centerLng != null && item.radiusKm ? (
            <Circle
              key={item.id}
              center={{ latitude: item.centerLat, longitude: item.centerLng }}
              radius={item.radiusKm * 1000}
              strokeColor="rgba(52,199,89,0.9)"
              fillColor="rgba(52,199,89,0.12)"
            />
          ) : null
        )}
      </MapView>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Hizmet Alanı ve Müsaitlik</Text>
        <Text style={styles.cardSubtitle}>
          Merkez otomatik olarak mevcut konumundan alınıyor. Yarıçapı ve müsaitlik saatlerini sen belirliyorsun.
        </Text>

        <Text style={styles.label}>Kurye adı</Text>
        <TextInput
          style={styles.input}
          value={form.courierName}
          onChangeText={(value) => setForm((prev) => ({ ...prev, courierName: value }))}
        />

        <View style={styles.row}>
          <View style={styles.half}>
            <Text style={styles.label}>Tarih</Text>
            <TextInput
              style={styles.input}
              value={form.date}
              onChangeText={(value) => setForm((prev) => ({ ...prev, date: value }))}
              placeholder="2026-03-28"
            />
          </View>
          <View style={styles.half}>
            <Text style={styles.label}>Yarıçap (km)</Text>
            <TextInput
              style={styles.input}
              value={form.radiusKm}
              onChangeText={(value) => setForm((prev) => ({ ...prev, radiusKm: value }))}
              keyboardType="numeric"
            />
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.half}>
            <Text style={styles.label}>Başlangıç</Text>
            <TextInput
              style={styles.input}
              value={form.startTime}
              onChangeText={(value) => setForm((prev) => ({ ...prev, startTime: value }))}
              placeholder="14:00"
            />
          </View>
          <View style={styles.half}>
            <Text style={styles.label}>Bitiş</Text>
            <TextInput
              style={styles.input}
              value={form.endTime}
              onChangeText={(value) => setForm((prev) => ({ ...prev, endTime: value }))}
              placeholder="16:00"
            />
          </View>
        </View>

        <Text style={styles.label}>Not</Text>
        <TextInput
          style={[styles.input, styles.notesInput]}
          value={form.notes}
          onChangeText={(value) => setForm((prev) => ({ ...prev, notes: value }))}
          multiline
          placeholder="Örn. sadece merkez mahalle teslimat"
        />

        <TouchableOpacity
          style={[styles.primaryButton, isSaving && styles.buttonDisabled]}
          onPress={saveAvailability}
          disabled={isSaving}
        >
          <Text style={styles.primaryButtonText}>
            {isSaving ? 'Kaydediliyor...' : 'Müsaitliği Kaydet'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Kayıtlı Hizmet Alanları</Text>
        {availabilities.length === 0 ? (
          <Text style={styles.helperText}>Henüz kayıtlı hizmet alanı yok.</Text>
        ) : (
          availabilities.map((item) => (
            <View key={item.id} style={styles.availabilityItem}>
              <Text style={styles.availabilityTitle}>
                {item.courierName} - {item.radiusKm || 0} km
              </Text>
              <Text style={styles.availabilityMeta}>
                {item.date} {item.startTime} - {item.endTime}
              </Text>
              {!!item.notes && <Text style={styles.availabilityMeta}>{item.notes}</Text>}
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  map: {
    height: 280,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 12,
  },
  helperText: {
    fontSize: 15,
    color: '#666',
    lineHeight: 22,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    margin: 16,
    marginTop: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222',
    marginBottom: 6,
  },
  cardSubtitle: {
    fontSize: 13,
    lineHeight: 20,
    color: '#666',
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d9d9d9',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 15,
    backgroundColor: '#fafafa',
  },
  notesInput: {
    minHeight: 84,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
    marginHorizontal: -6,
  },
  half: {
    flex: 1,
    marginHorizontal: 6,
  },
  primaryButton: {
    marginTop: 18,
    backgroundColor: '#007AFF',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  availabilityItem: {
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#efefef',
  },
  availabilityTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#222',
  },
  availabilityMeta: {
    marginTop: 4,
    fontSize: 13,
    color: '#666',
  },
});
