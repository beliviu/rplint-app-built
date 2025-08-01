import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import api from '../api';
import Ionicons from 'react-native-vector-icons/Ionicons';
import color from '../colors';

const MonthlyCheckIn = () => {
  const navigation = useNavigation();
  const [recentData, setRecentData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await api.get('/app/recently');
      setRecentData(res.data.data);
    } catch (err) {
      console.error('Gagal ambil data:', err);
      Alert.alert('Error', 'Gagal ambil data dari server, coba lagi nanti.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const getStatusText = status => {
    switch (status) {
      case 'sick':
        return 'Sakit';
      case 'permit':
        return 'Izin';
      case 'absent':
        return 'Alpa';
      default:
        return null;
    }
  };

  const getCheckInColor = status => {
    switch (status) {
      case 'sick':
      case 'permit':
        return '#FFD700';
      case 'absent':
        return '#f44336';
      case 'late':
        return 'orange';
      default:
        return '#0D92F4';
    }
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Riwayat Absen 30 Hari</Text>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
      ) : recentData.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Tidak ada data 30 hari terakhir.</Text>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.container}>
          {recentData.map((item, index) => {
            const checkInText = ['sick', 'permit', 'absent'].includes(
              item.status,
            )
              ? getStatusText(item.status)
              : item.checkIn;
            const checkOutText = ['sick', 'permit', 'absent'].includes(
              item.status,
            )
              ? '-'
              : item.checkOut;

            return (
              <View key={index} style={styles.row}>
                <Text style={[styles.cell, {color: '#333'}]}>{item.date}</Text>
                <Text
                  style={[
                    styles.checkIn,
                    {color: getCheckInColor(item.status)},
                  ]}>
                  {checkInText}
                </Text>
                <Text style={[styles.cell, {color: '#f44336'}]}>
                  {checkOutText}
                </Text>
              </View>
            );
          })}
        </ScrollView>
      )}
    </View>
  );
};

export default MonthlyCheckIn;

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: color.primary,
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 30,
    paddingBottom: 20,
  },
  backButton: {
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  container: {
    paddingBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    marginBottom: 8,
    padding: 14,
    borderRadius: 10,
    elevation: 2,
  },
  cell: {
    flex: 1,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '500',
  },
  checkIn: {
    flex: 1,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '500',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: '#fff',
    fontSize: 16,
    fontStyle: 'italic',
  },
});
