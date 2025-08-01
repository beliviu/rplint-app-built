import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import api from "../api/index.js";
import color from "../colors";

const SubjectScreen = () => {
  const [selectedTab, setSelectedTab] = useState("general");
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchSchedule();
  }, []);

  const fetchSchedule = async () => {
    try {
      const response = await api.get("/app/subject");
      setSchedule(response.data.schedule);
    } catch (error) {
      console.error("Error fetch schedule:", error);
      setSchedule([]);
    } finally {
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
        <View style={styles.row}>
          <Text style={{ color: "#999", fontStyle: "italic" }}>Tidak ada data</Text>
        </View>
      );
    }
    return data.map((row, i) => (
      <View key={i} style={[styles.row, i % 2 === 0 ? styles.evenRow : null]}>
        <Text style={[styles.cell, styles.subjectCell, { flex: 1 }]}>{row.subject}</Text>
        <Text style={[styles.cell, styles.timeCell, { flex: 1 }]}>{row.time}</Text>
      </View>
    ));
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <Text style={styles.title}>Jadwal Mata Pelajaran</Text>

        <View style={styles.toggleContainer}>
          <TouchableOpacity
            style={[styles.toggleButton, selectedTab === "general" && styles.activeButton]}
            onPress={() => setSelectedTab("general")}
          >
            <Text style={[styles.toggleText, selectedTab === "general" && styles.activeText]}>
              Umum
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleButton, selectedTab === "major" && styles.activeButton]}
            onPress={() => setSelectedTab("major")}
          >
            <Text style={[styles.toggleText, selectedTab === "major" && styles.activeText]}>
              Produktif
            </Text>
          </TouchableOpacity>
        </View>

        {schedule.map((item, index) => (
          <View key={index} style={styles.dayContainer}>
            <Text style={styles.dayTitle}>{item.day}</Text>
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
  content: {
    padding: 16,
    paddingBottom: 100,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 16,
    marginTop: 18,
    color: "#fff",
  },
  toggleContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 16,
  },
  toggleButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#0D92F4",
    marginHorizontal: 10,
    backgroundColor: "#0D92F4",
  },
  activeButton: {
    backgroundColor: "#fff",
  },
  toggleText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  activeText: {
    color: "#0D92F4",
  },
  dayContainer: {
    marginBottom: 20,
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  dayTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#333",
    marginBottom: 8,
  },
  table: {
    borderWidth: 1,
    borderColor: "#0D92F4",
    borderRadius: 12,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  evenRow: {
    backgroundColor: "#e8f4ff",
  },
  cell: {
    fontSize: 16,
  },
  subjectCell: {
    fontWeight: "600",
  },
  timeCell: {
    textAlign: "right",
  },
  headerRow: {
    backgroundColor: "#0D92F4",
  },
  headerCell: {
    color: "#fff",
    fontWeight: "700",
  },
});

export default SubjectScreen;
