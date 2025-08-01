import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const AboutAppScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Icon name="arrow-back-outline" size={24} color="black" />
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Image
          source={require("../../assets/icon.png")}
          style={styles.logo}
        />
        <Text style={styles.appName}>RPLint App</Text>
        <Text style={styles.version}>Versi 1.0.1</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tentang Aplikasi</Text>
          <Text style={styles.description}>
            RPLint: Absensi Siswa Berbasis Fingerprint ini, adalah aplikasi yang dirancang untuk mempermudah proses
            pencatatan kehadiran siswa secara otomatis dan akurat menggunakan teknologi sidik jari (fingerprint).
            Dengan sistem ini, setiap siswa cukup menempelkan jarinya pada alat fingerprint untuk mencatat kehadirannya.

            Aplikasi ini terintegrasi langsung dengan database sekolah, sehingga data kehadiran tersimpan secara real-time
            dan dapat diakses oleh guru, wali kelas, maupun pihak administrasi sekolah. Fitur ini membantu dalam mengurangi kecurangan absensi,
            mempercepat rekapitulasi data, dan meningkatkan kedisiplinan siswa.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Dikembangkan oleh</Text>
          <Text style={styles.developer}>Habbibunayka Miftah A.R. (Full Stack Developer)    </Text>
          <Text style={styles.developer}>Muhammad Istiqlal Fajar S. (Front End Developer)</Text>
          <Text style={styles.developer}>Ayu Putri Ramdani (UI/UX Designer)</Text>
        </View>

        <View style={styles.sectionFooter}>
          <Icon name="school-outline" size={20} color="#000" />
          <Text style={styles.footer}>© 2025 SMK Negeri 1 Cibinong. All rights reserved.</Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default AboutAppScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff', // putih polos
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  scrollContent: {
    alignItems: 'center',
    paddingBottom: 30,
  },
  backButton: {
    position: 'absolute',
    top: 20,
    left: 20,
    zIndex: 1,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
    backgroundColor: '#1E90FF',
  },
  appName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0B3D91',
  },
  version: {
    fontSize: 14,
    color: 'gray',
    marginBottom: 20,
  },
  section: {
    width: '100%',
    marginBottom: 30,
  },
  sectionFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0B3D91',
    marginBottom: 10,
  },
  description: {
    color: '#1A1A1A',
    fontSize: 13,
    lineHeight: 22,
  },
  developer: {
    fontSize: 13,
    color: '#1A1A1A',
  },
  footer: {
    fontSize: 13,
    color: '#000',
    marginLeft: 5,
  },
});
