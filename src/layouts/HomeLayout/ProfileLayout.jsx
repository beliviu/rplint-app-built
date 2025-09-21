import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  Image,
  TouchableOpacity,
  Platform,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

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
      <View style={styles.profileCard}>
        <TouchableOpacity onPress={handleImagePress} style={styles.imageContainer}>
          <Image
            source={
              user?.profile_photo
                ? { uri: 'https://rplint.rplcibione.id/uploads/' + user.profile_photo }
                : require("../../../assets/person-dummy.jpg")
            }
            style={styles.profileImage}
          />
          <View style={styles.editButton}>
            <Icon name="pencil" size={14} color="#fff" />
          </View>
        </TouchableOpacity>
        
        <View style={styles.profileInfo}>
          <Text style={styles.name}>
            {user?.name || "Nama tidak tersedia"}
          </Text>
          <View style={styles.classContainer}>
            <Icon name="school" size={16} color="rgba(255, 255, 255, 0.8)" />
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
    backgroundColor: "#0D92F4",
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    ...Platform.select({
      android: {
        elevation: 6,
      },
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
      },
    }),
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  imageContainer: {
    position: 'relative',
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 1,
    borderColor: '#fff',
  },
  editButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#0D92F4', // Mengganti colors.primary dengan warna biru
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  profileInfo: {
    marginLeft: 20,
    flex: 1,
  },
  name: {
    fontWeight: "bold",
    fontSize: 20,
    color: "white",
    marginBottom: 5,
  },
  classContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  class: {
    fontWeight: "500",
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.8)",
    marginLeft: 5,
  },
});

export default ProfileLayout;