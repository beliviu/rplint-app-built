import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  Image,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ProfileLayout = ({ refreshTrigger }) => {
  const navigation = useNavigation();
  const [user, setUser] = useState(null);

  const handleImagePress = () => {
    navigation.navigate("EditProfilScreen");
  };

  const fetchUserData = async () => {
    try {
      const userDataString = await AsyncStorage.getItem("user");
      if (userDataString) {
        const userData = JSON.parse(userDataString);
        setUser(userData);
      }
    } catch (error) {
      console.error("Gagal ambil data user:", error);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  useEffect(() => {
    fetchUserData();
  }, [refreshTrigger]);

  return (
    <View style={styles.container}>
      <View style={styles.main}>
        <View style={styles.profileContainer}>
          <TouchableOpacity onPress={handleImagePress}>
            <Image
              source={
                user?.profile_photo
                  ? { uri: 'https://rplint.rplcibione.id/uploads/' + user.profile_photo }
                  : require("../../../assets/person-dummy.jpg")
              }
              style={styles.profileImage}
            />
          </TouchableOpacity>
          <View style={styles.profileInfo}>
            <Text style={styles.name}>
              {user?.name || "Nama tidak tersedia"}
            </Text>
            <Text style={styles.class}>
              {user?.class_name || "Kelas tidak tersedia"}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D92F4",
  },
  main: {
    flex: 1,
  },
  profileContainer: {
    flexDirection: "row",
    width: "100%",
    alignItems: "center",
    paddingHorizontal: 30,
    paddingVertical: 20,
    borderRadius: 10,
    shadowColor: "white",
    maxHeight: 120,
    marginTop: 30,
  },
  profileImage: {
    borderRadius: 50,
    height: 75,
    width: 75,
    backgroundColor: "#f0f0f0",
  },
  profileInfo: {
    marginLeft: 20,
  },
  name: {
    fontWeight: "900",
    fontSize: 19,
    color: "white",
    maxWidth: 208,
    flexWrap: "wrap",
  },
  class: {
    fontWeight: "normal",
    fontSize: 16,
    color: "white",
  },
});

export default ProfileLayout;
