import React, { useState, useCallback } from 'react';
import {
  View, Text, SafeAreaView, StyleSheet, FlatList,
  TouchableOpacity, ActivityIndicator, Alert
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';

const BASE_URL = 'http://10.1.15.171:8080/api/buildings';

export default function ApartScreen({ navigation }) {
  const [apartments, setApartments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchApartments = async () => {
    try {
      const response = await fetch(`${BASE_URL}/apartment`);
      const data = await response.json();
      setApartments(data);
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Gagal mengambil data apartemen');
    } finally {
      setLoading(false);
    }
    };

    useFocusEffect(
        useCallback(() => {
            fetchApartments();
        }, [])
    );

    const renderItem = ({ item }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Detail', { apartment: item })}
        >
            <View style={styles.cardContent}>
                <View style={styles.infoContainer}>
                    <Text style={styles.title}>{item.buildingName}</Text>
                    <Text style={styles.production}>{item.location}</Text>
                    <Text style={styles.genres}>{item.buildingType}</Text>
                    <Text style={styles.date}>Price: {item.price}</Text>
                </View>
                <MaterialIcons name="chevron-right" size={24} color="#999" />
            </View>
        </TouchableOpacity>
    );

    if (loading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color="#FF9800" />
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <FlatList
                data={apartments}
                keyExtractor={(item) => item.idBuilding.toString()}
                renderItem={renderItem}
                contentContainerStyle={styles.list}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>Tidak ada apartemen tersedia</Text>
                }
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  list: { padding: 16 },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 12,
    padding: 16,
    elevation: 2,
  },
  cardContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  infoContainer: { flex: 1 },
  title: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  production: { fontSize: 14, color: '#666', marginTop: 4 },
  genres: { fontSize: 14, color: '#FF9800', marginTop: 4 },
  date: { fontSize: 12, color: '#999', marginTop: 2 },
  emptyText: { textAlign: 'center', marginTop: 50, color: '#999', fontSize: 16 },
});