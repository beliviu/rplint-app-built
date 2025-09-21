import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  Platform,
} from "react-native";
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const SubjectScreen = () => {
  const [selectedTab, setSelectedTab] = useState("general");
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Data dummy untuk jadwal pelajaran
  const dummySchedule = [
    {
      day: "Senin",
      general: [
        { subject: "Bahasa Indonesia", time: "07:00-08:30", icon: "book-open-variant" },
        { subject: "Matematika", time: "08:30-10:00", icon: "calculator" },
        { subject: "Pendidikan Agama", time: "10:00-11:30", icon: "church" },
      ],
      major: [
        { subject: "Pemrograman Web", time: "12:30-14:00", icon: "language-html5" },
        { subject: "Basis Data", time: "14:00-15:30", icon: "database" },
      ]
    },
    {
      day: "Selasa",
      general: [
        { subject: "Bahasa Inggris", time: "07:00-08:30", icon: "translate" },
        { subject: "IPA", time: "08:30-10:00", icon: "flask" },
        { subject: "IPS", time: "10:00-11:30", icon: "earth" },
      ],
      major: [
        { subject: "Jaringan Komputer", time: "12:30-14:00", icon: "lan" },
        { subject: "Desain Grafis", time: "14:00-15:30", icon: "palette" },
      ]
    },
    {
      day: "Rabu",
      general: [
        { subject: "Penjaskes", time: "07:00-08:30", icon: "basketball" },
        { subject: "Seni Budaya", time: "08:30-10:00", icon: "music-note" },
        { subject: "PKn", time: "10:00-11:30", icon: "account-group" },
      ],
      major: [
        { subject: "Teknik Komputer", time: "12:30-14:00", icon: "desktop-classic" },
        { subject: "Sistem Operasi", time: "14:00-15:30", icon: "linux" },
      ]
    },
    {
      day: "Kamis",
      general: [
        { subject: "Bahasa Indonesia", time: "07:00-08:30", icon: "book-open-variant" },
        { subject: "Matematika", time: "08:30-10:00", icon: "calculator" },
        { subject: "Biologi", time: "10:00-11:30", icon: "leaf" },
      ],
      major: [
        { subject: "Pemrograman Mobile", time: "12:30-14:00", icon: "cellphone" },
        { subject: "Keamanan Jaringan", time: "14:00-15:30", icon: "shield-lock" },
      ]
    },
    {
      day: "Jumat",
      general: [
        { subject: "Fisika", time: "07:00-08:30", icon: "lightning-bolt" },
        { subject: "Kimia", time: "08:30-10:00", icon: "test-tube" },
        { subject: "Ekonomi", time: "10:00-11:30", icon: "cash" },
      ],
      major: [
        { subject: "Project Based Learning", time: "12:30-15:30", icon: "application-edit" },
      ]
    }
  ];

  useEffect(() => {
    fetchSchedule();
  }, []);

  const fetchSchedule = async () => {
    try {
      // Simulasi loading data dari API
      setTimeout(() => {
        setSchedule(dummySchedule);
        setLoading(false);
        setRefreshing(false);
      }, 1000);
    } catch (error) {
      console.error("Error fetch schedule:", error);
      setSchedule([]);
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchSchedule();
  };

  const renderRow = (item) => {
    const data = item[selectedTab];
    if (!data || data.length === 0) {
      return (
        <View style={styles.emptyRow}>
          <Text style={styles.emptyText}>Tidak ada jadwal</Text>
        </View>
      );
    }
    return data.map((row, i) => (
      <View key={i} style={[styles.row, i % 2 === 0 ? styles.evenRow : styles.oddRow]}>
        <View style={styles.subjectContainer}>
          <View style={[styles.iconContainer, selectedTab === "general" ? styles.generalIcon : styles.majorIcon]}>
            <Icon name={row.icon} size={20} color="#fff" />
          </View>
          <Text style={styles.subjectCell}>{row.subject}</Text>
        </View>
        <View style={styles.timeContainer}>
          <Text style={styles.timeCell}>{row.time}</Text>
        </View>
      </View>
    ));
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#fff" />
        <Text style={styles.loadingText}>Memuat jadwal...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <View style={styles.headerContainer}>
          <Text style={styles.title}>Jadwal Pelajaran</Text>
          <View style={styles.subtitleContainer}>
            <Icon name="calendar-week" size={20} color="#fff" style={styles.subtitleIcon} />
            <Text style={styles.subtitle}>Semester Genap 2022/2023</Text>
          </View>
        </View>

        <View style={styles.toggleContainer}>
          <TouchableOpacity
            style={[styles.toggleButton, selectedTab === "general" && styles.activeGeneralButton]}
            onPress={() => setSelectedTab("general")}
          >
            <Icon name="book-open-page-variant" size={18} color={selectedTab === "general" ? "#0D92F4" : "#fff"} />
            <Text style={[styles.toggleText, selectedTab === "general" && styles.activeGeneralText]}>
              Umum
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleButton, selectedTab === "major" && styles.activeMajorButton]}
            onPress={() => setSelectedTab("major")}
          >
            <Icon name="laptop" size={18} color={selectedTab === "major" ? "#FF9800" : "#fff"} />
            <Text style={[styles.toggleText, selectedTab === "major" && styles.activeMajorText]}>
              Kejuruan
            </Text>
          </TouchableOpacity>
        </View>

        {schedule.map((item, index) => (
          <View key={index} style={styles.dayContainer}>
            <View style={styles.dayHeader}>
              <Icon name="calendar-today" size={20} color="#0D92F4" style={styles.dayIcon} />
              <Text style={styles.dayTitle}>{item.day}</Text>
              <View style={styles.dayBadge}>
                <Text style={styles.dayBadgeText}>
                  {item[selectedTab].length} pelajaran
                </Text>
              </View>
            </View>
            <View style={styles.table}>
              <View style={[styles.row, styles.headerRow]}>
                <Text style={[styles.cell, styles.headerCell, { flex: 1 }]}>Pelajaran</Text>
                <Text style={[styles.cell, styles.headerCell, { flex: 0.4, textAlign: "center" }]}>
                  Waktu
                </Text>
              </View>
              {renderRow(item)}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D92F4",
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: "#0D92F4",
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    color: "#fff",
    marginTop: 10,
    fontSize: 16,
  },
  content: {
    padding: 16,
    paddingBottom: 100,
  },
  headerContainer: {
    marginBottom: 24,
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: "#fff",
    marginBottom: 8,
  },
  subtitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  subtitleIcon: {
    marginRight: 5,
  },
  subtitle: {
    color: "rgba(255, 255, 255, 0.9)",
    fontSize: 14,
  },
  toggleContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 24,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 30,
    padding: 4,
  },
  toggleButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginHorizontal: 4,
    flex: 1,
    justifyContent: "center",
  },
  activeGeneralButton: {
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  activeMajorButton: {
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  toggleText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
    marginLeft: 6,
  },
  activeGeneralText: {
    color: "#0D92F4",
  },
  activeMajorText: {
    color: "#FF9800",
  },
  dayContainer: {
    marginBottom: 20,
    backgroundColor: "#fff",
    borderRadius: 16,
    overflow: "hidden",
    ...Platform.select({
      android: {
        elevation: 6,
      },
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
    }),
  },
  dayHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  dayIcon: {
    marginRight: 10,
  },
  dayTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#333",
    flex: 1,
  },
  dayBadge: {
    backgroundColor: "#0D92F4",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  dayBadgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  table: {
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    paddingVertical: 16,
    paddingHorizontal: 16,
    alignItems: "center",
  },
  evenRow: {
    backgroundColor: "#f8f9fa",
  },
  oddRow: {
    backgroundColor: "#fff",
  },
  emptyRow: {
    paddingVertical: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    color: "#999",
    fontStyle: "italic",
    fontSize: 16,
  },
  subjectContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  generalIcon: {
    backgroundColor: "#0D92F4",
  },
  majorIcon: {
    backgroundColor: "#FF9800",
  },
  subjectCell: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    flex: 1,
  },
  timeContainer: {
    flex: 0.4,
    alignItems: "flex-end",
  },
  timeCell: {
    fontSize: 14,
    fontWeight: "500",
    color: "#666",
    backgroundColor: "#f0f0f0",
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
    textAlign: "center",
  },
  headerRow: {
    backgroundColor: "#0D92F4",
    paddingVertical: 12,
  },
  headerCell: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },
});

export default SubjectScreen;