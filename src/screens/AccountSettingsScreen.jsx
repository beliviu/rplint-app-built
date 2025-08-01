import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    SafeAreaView,
    ScrollView,
    Image,
    ToastAndroid,
    ActivityIndicator,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import { useNavigation } from "@react-navigation/native";
import Clipboard from "@react-native-clipboard/clipboard";
import AsyncStorage from "@react-native-async-storage/async-storage";
import color from "../colors";

const AccountSettingsScreen = () => {
    const [userData, setUserData] = useState(null);
    const navigation = useNavigation();

    useEffect(() => {
        const getUserData = async () => {
            try {
                const jsonValue = await AsyncStorage.getItem("user");
                if (jsonValue != null) {
                    setUserData(JSON.parse(jsonValue));
                }
            } catch (e) {
                console.error("Gagal ambil data dari AsyncStorage", e);
            }
        };

        getUserData();
    }, []);

    const copyToClipboard = async (text, label) => {
        await Clipboard.setString(text);
        ToastAndroid.show(`${label} disalin`, ToastAndroid.SHORT);
    };

    if (!userData) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#fff" />
            </View>
        );
    }

    const biodata = [
        { label: "Nama", value: userData.name },
        { label: "Email", value: userData.email },
        { label: "NIS", value: userData.nis },
        { label: "NISN", value: userData.nisn },
        { label: "Alamat", value: userData.address },
        { label: "Nomor Telepon", value: userData.phone_number },
    ];

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={styles.backButton}
                >
                    <Icon name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Profil & Akun</Text>
            </View>

            <ScrollView contentContainerStyle={styles.container}>
                <View style={styles.avatarContainer}>
                    <Image
                        source={
                            userData?.profile_photo
                                ? {
                                      uri:
                                          "https://rplint.rplcibione.id/uploads/" +
                                          userData.profile_photo,
                                  }
                                : require("../../assets/person-dummy.jpg")
                        }
                        style={styles.avatar}
                    />
                </View>

                <View style={styles.infoCard}>
                    {biodata.map((item, index) => (
                        <View key={index} style={styles.infoRow}>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.label}>{item.label}</Text>
                                <Text style={styles.value}>{item.value}</Text>
                            </View>
                            <TouchableOpacity
                                onPress={() =>
                                    copyToClipboard(item.value, item.label)
                                }
                            >
                                <Icon name="content-copy" size={20} color="#777" />
                            </TouchableOpacity>
                        </View>
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default AccountSettingsScreen;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#0D92F4", 
    },
    loadingContainer: {
        flex: 1,
        backgroundColor: "#0D92F4",
        justifyContent: "center",
        alignItems: "center",
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 15,
        paddingTop: 20,
        paddingBottom: 20,
    },
    backButton: {
        marginRight: 10,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#fff",
    },
    container: {
        padding: 20,
        alignItems: "center",
    },
    avatarContainer: {
        marginBottom: 30,
    },
    avatar: {
        width: 110,
        height: 110,
        borderRadius: 55,
        backgroundColor: "#ccc",
    },
    infoCard: {
        width: "100%",
        backgroundColor: "#f0f0f0",
        padding: 20,
        borderRadius: 12,
        marginBottom: 30,
        elevation: 1,
    },
    infoRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 15,
    },
    label: {
        color: "#777",
        fontSize: 13,
    },
    value: {
        color: "#333",
        fontSize: 16,
        fontWeight: "600",
    },
});
