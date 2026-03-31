import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useOrderStore } from '../store/orderStore';
import { apiService } from '../services/api';

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const { addOrder } = useOrderStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    orderCode: '',
    deliveryAddress: '',
    addressNote: '',
    deliveryLat: '',
    deliveryLng: '',
  });

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleCreateOrder = async () => {
    if (!form.orderCode.trim() || !form.deliveryAddress.trim()) {
      Alert.alert('Eksik bilgi', 'Siparis kodu ve teslimat adresi zorunludur.');
      return;
    }

    setIsSubmitting(true);
    const response = await apiService.createRestaurantOrder({
      orderCode: form.orderCode.trim(),
      deliveryAddress: form.deliveryAddress.trim(),
      addressNote: form.addressNote.trim() || undefined,
      deliveryLat: form.deliveryLat ? Number(form.deliveryLat) : undefined,
      deliveryLng: form.deliveryLng ? Number(form.deliveryLng) : undefined,
      sourcePlatform: 'trendyol',
    });

    setIsSubmitting(false);

    if (!response.success || !response.data) {
      Alert.alert('Hata', response.error || 'Siparis olusturulamadi.');
      return;
    }

    addOrder(response.data);
    setForm({
      orderCode: '',
      deliveryAddress: '',
      addressNote: '',
      deliveryLat: '',
      deliveryLng: '',
    });

    Alert.alert('Basarili', 'Siparis kaydedildi.');
    navigation.navigate('Orders');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Restoran Siparis Olustur</Text>
        <Text style={styles.subtitle}>
          Minimum veri modeliyle siparis kodu, teslimat adresi ve istege bagli konum bilgisi kaydet.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Siparis Kodu</Text>
        <TextInput
          style={styles.input}
          value={form.orderCode}
          onChangeText={(value) => updateField('orderCode', value)}
          placeholder="Orn. TY-10482"
          autoCapitalize="characters"
        />

        <Text style={styles.label}>Teslimat Adresi</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={form.deliveryAddress}
          onChangeText={(value) => updateField('deliveryAddress', value)}
          placeholder="Acik adresi gir"
          multiline
        />

        <Text style={styles.label}>Adres Notu</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={form.addressNote}
          onChangeText={(value) => updateField('addressNote', value)}
          placeholder="Blok, kat, daire, kapı notu gibi ek bilgiler"
          multiline
        />

        <Text style={styles.sectionTitle}>Istege bagli konum</Text>
        <Text style={styles.helperText}>
          Telefon numarasi tutulmuyor. Konum varsa enlem ve boylam girilebilir; yoksa sadece adresle devam edilir.
        </Text>

        <View style={styles.row}>
          <View style={styles.half}>
            <Text style={styles.label}>Enlem</Text>
            <TextInput
              style={styles.input}
              value={form.deliveryLat}
              onChangeText={(value) => updateField('deliveryLat', value)}
              placeholder="41.0082"
              keyboardType="numeric"
            />
          </View>
          <View style={styles.half}>
            <Text style={styles.label}>Boylam</Text>
            <TextInput
              style={styles.input}
              value={form.deliveryLng}
              onChangeText={(value) => updateField('deliveryLng', value)}
              placeholder="28.9784"
              keyboardType="numeric"
            />
          </View>
        </View>

        <TouchableOpacity
          style={[styles.button, isSubmitting && styles.buttonDisabled]}
          onPress={handleCreateOrder}
          disabled={isSubmitting}
        >
          <Text style={styles.buttonText}>
            {isSubmitting ? 'Kaydediliyor...' : 'Siparisi Kaydet'}
          </Text>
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
  content: {
    padding: 16,
  },
  header: {
    marginTop: 16,
    marginBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 22,
    color: '#666',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    marginTop: 12,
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
  textArea: {
    minHeight: 88,
    textAlignVertical: 'top',
  },
  sectionTitle: {
    marginTop: 18,
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
  },
  helperText: {
    marginTop: 6,
    fontSize: 13,
    lineHeight: 20,
    color: '#666',
  },
  row: {
    flexDirection: 'row',
    marginHorizontal: -6,
  },
  half: {
    flex: 1,
    marginHorizontal: 6,
  },
  button: {
    marginTop: 24,
    backgroundColor: '#007AFF',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
