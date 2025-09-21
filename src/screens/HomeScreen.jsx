import React, { useEffect, useRef, useState, useCallback } from "react";
import { View, StyleSheet, Animated, FlatList, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import ProfileLayout from "../layouts/HomeLayout/ProfileLayout";
import AttendanceTime from "../layouts/HomeLayout/AttendanceTime";
import AttendanceCount from "../layouts/HomeLayout/AttendanceCount";
import AttendanceHistory from "../layouts/HomeLayout/AttendanceHistory";
import colors from "../colors";
import api from "../api";

const HomeScreen = () => {
  const [data, setData] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [refreshProfileTrigger, setRefreshProfileTrigger] = useState(0);
  const scrollY = useRef(new Animated.Value(0)).current;

  const fetchHomeData = useCallback(async () => {
    try {
      const res = await api.get("/app/home");
      setData(res.data);
    } catch (error) {
      console.error("Gagal ambil data home:", error);
      Alert.alert("Error", "Gagal ambil data dari server, coba lagi nanti.");
    }
  }, []);

  const fetchAccountData = useCallback(async () => {
    try {
      const accountRes = await api.get("/app/account");
      const accountData = accountRes.data?.data;

      await AsyncStorage.setItem("user", JSON.stringify(accountData));
      setRefreshProfileTrigger(prev => prev + 1); // Trigger buat update ProfileLayout

    } catch (error) {
      console.error("Gagal ambil data account:", error);
      Alert.alert("Error", "Gagal ambil data akun, coba lagi nanti.");
    }
  }, []);

  useEffect(() => {
    fetchHomeData();
  }, [fetchHomeData]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await fetchHomeData();
      await fetchAccountData();
    } catch (e) {
      console.log(e);
    }
    setRefreshing(false);
  }, [fetchHomeData, fetchAccountData]);

  const opacity = scrollY.interpolate({
    inputRange: [0, 150],
    outputRange: [1, 0],
    extrapolate: "clamp",
  });

  const dummyData = [{ key: "dummy" }];

  return (
    <View style={styles.main}>
      <Animated.View style={[styles.profileContainer, { opacity }]}>
        <ProfileLayout refreshTrigger={refreshProfileTrigger} />
      </Animated.View>

      <FlatList
        data={dummyData}
        keyExtractor={(item) => item.key}
        renderItem={null}
        contentContainerStyle={styles.scrollContainer}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        refreshing={refreshing}
        onRefresh={onRefresh}
        ListHeaderComponent={
          <View style={styles.container}>
            <AttendanceTime
              checkIn={data?.checkIn ?? "-"}
              checkOut={data?.checkOut ?? "-"}
              status={data?.status ?? "-"}
            />
            <AttendanceCount
              present={data?.presentCount ?? 0}
              absent={data?.absentCount ?? 0}
              permit={data?.permitCount ?? 0}
            />
            <AttendanceHistory
              schedule={data?.schedule ?? []}
              fiveStatus={data?.fiveStatus ?? []}
            />
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    flex: 1,
    width: "100%",
    height: "100%",
    position: "relative",
    backgroundColor: colors.primary,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    paddingBottom: 20,
    zIndex: 4,
  },
  container: {
    width: "100%",
    padding: 20,
    backgroundColor: "#fff",
    marginTop: 160,
    borderTopLeftRadius: 40,    
    borderTopRightRadius: 40,   
    minHeight: 850,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
  },
  profileContainer: {
    position: "absolute",
    top: 0,
    width: "100%",
    zIndex: 0,
  },
});

export default HomeScreen;
