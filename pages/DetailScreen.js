import React, { useState } from 'react';
import {
  View, Text, SafeAreaView, StyleSheet, TextInput,
  TouchableOpacity, Alert, ScrollView, ActivityIndicator
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

const BASE_URL = 'http://10.1.15.171:8080/api/buildings';

export default function DetailScreen({ route, navigation }) {
    const building = route.params?.building || null;
    const isEdit = building !== null;
    const [buildingName, setBuildingName] = useState(building?.buildingName || '');
    const [buildingType, setBuildingType] = useState(building?.buildingType || '');
    const [location, setLocation] = useState(building?.location || '');
    const [buildingArea, setBuildingArea] = useState(building?.buildingArea ? String(building.buildingArea) : '');
    const [price, setPrice] = useState(building?.price ? String(building.price) : '');

    const handleCreate = async () => {
        if (!buildingName.trim()) {
            Alert.alert('Validasi', 'Building Name harus diisi!');
            return;
        }

        if (!buildingType.trim()) {
            Alert.alert('Validasi', 'Building Type harus diisi!');
            return;
        }

        if (!location.trim()) {
            Alert.alert('Validasi', 'Location harus diisi!');
            return;
        }

        if (!buildingArea.trim() || isNaN(buildingArea)) {
            Alert.alert('Validasi', 'Building Area harus diisi dengan angka!');
            return;
        }

        if (!price.trim() || isNaN(price)) {
            Alert.alert('Validasi', 'Price harus diisi dengan angka!');
            return;
        }

        try {
            const res = await fetch(`${BASE_URL}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ buildingName, buildingType, location, buildingArea: Number(buildingArea), price: Number(price) }),
            });
            if (res.ok) {
                Alert.alert('Sukses', 'Data Apartemen berhasil ditambahkan!');
                navigation.goBack();
            } else {
                Alert.alert('Error', 'Gagal menambahkan data');
            }
        } catch (e) {
            Alert.alert('Error', 'Tidak dapat terhubung ke server');
        }
    };

    const handleDelete = async () => {
        const konfirmasi = window.confirm(`Yakin ingin menghapus ${building.buildingName}?`);
        if (!konfirmasi) return;
        try {            
            const response = await fetch(`${BASE_URL}/${building.idBuilding}`, { method: 'DELETE' });
            console.log('Response status:', response.status);
            if (response.ok) {
                window.alert('Data berhasil dihapus');
                navigation.goBack();
            } else {
                window.alert(`Gagal hapus, status: ${response.status}`);
            }
        } catch (error) {
            console.error('Error:', error.message);
            window.alert('Error: ' + error.message);
        }
    };

    const handleApartment = () => {
        navigation.navigate('ApartScreen', { building });
    };

    const handleHouse = () => {
        navigation.navigate('HouseScreen', { building });
    }

    return (
        <ScrollView style={styles.container}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.kembali}>
                <Text style={styles.backText}>← Back</Text>
            </TouchableOpacity>
            <View style={styles.card}>
                <Text style={styles.label}>Building Name</Text>
                <TextInput
                    style={styles.input}
                    value={buildingName}
                    onChangeText={setBuildingName}
                    placeholder="Building Name"
                />

                <Text style={styles.label}>Building Type</Text>
                <TextInput
                    style={styles.input}
                    value={buildingType}
                    onChangeText={(val) => setBuildingType(val.replace(/[^a-zA-Z0-9 ]/g, ''))}
                    placeholder="1= Apartment, 2= House"
                    keyboardType='numeric'
                    maxLength={1}
                />

                <Text style={styles.label}>Location</Text>
                <TextInput
                    style={styles.input}
                    value={location}
                    onChangeText={setLocation}
                    placeholder="Location"
                />
                <Text style={styles.label}>Building Area</Text>
                <TextInput
                    style={styles.input}
                    value={buildingArea}
                    onChangeText={setBuildingArea}
                    placeholder="Building Area"
                    keyboardType="numeric"
                />

                <Text style={styles.label}>Price</Text>
                <TextInput
                    style={styles.input}
                    value={price}
                    onChangeText={setPrice}
                    placeholder="Price"
                    keyboardType="numeric"
                />

                {!isEdit ? (
                    <TouchableOpacity style={styles.tambah} onPress={handleCreate}>
                        <Text style={styles.btnText}>+ Add Data</Text>
                    </TouchableOpacity>
                    
                ) : (
                    <View style={styles.actionRow}>
                        <TouchableOpacity style={styles.hapus} onPress={handleDelete}>
                            <Text style={styles.btnText}>Delete</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    paddingTop: 50,
  },

  kembali: {
    marginHorizontal: 16,
    marginBottom: 16,
    alignSelf: 'flex-start',
    backgroundColor: '#e5e7eb',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },

  backText: {
    color: '#111827',
    fontWeight: '600',
    fontSize: 14,
  },

  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    padding: 22,
    borderRadius: 20,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.08,
    shadowRadius: 5,

    elevation: 4,
    marginBottom: 30,
  },

  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 8,
    marginTop: 14,
  },

  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    backgroundColor: '#f9fafb',
    color: '#111827',
  },

  tambah: {
    flex: 1,
    backgroundColor: '#2563eb',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },

  actionRow: {
    flexDirection: 'row',
    marginTop: 28,
    gap: 12,
  },

  hapus: {
    flex: 1,
    backgroundColor: '#ef4444',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },

  apartment: {
    flex: 1,
    backgroundColor: '#0bb7f5',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },

  house: {
    flex: 1,
    backgroundColor: '#0bb7f5',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },

  btnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
});