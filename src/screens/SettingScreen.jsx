import React from "react";
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
    Alert,
} from "react-native";
// Ganti Ionicons pake react-native-vector-icons yang biasa, misal:
import Icon from "react-native-vector-icons/Ionicons"; 
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import api from "../api";

const SettingScreen = () => {
    const navigation = useNavigation();

    const handleLogout = async () => {
        Alert.alert(
            "Konfirmasi",
            "Yakin mau keluar?",
            [
                {
                    text: "Batal",
                    style: "cancel",
                },
                {
                    text: "Keluar",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await api.post("/app/logout");
                            await AsyncStorage.removeItem("token");
                            navigation.reset({
                                index: 0,
                                routes: [{ name: "Login" }],
                            });
                        } catch (err) {
                            console.error("Gagal logout:", err);
                        }
                    },
                },
            ],
            { cancelable: true }
        );
    };

    const settingsSections = [
        {
            title: "Akun",
            data: [
                {
                    icon: "person-circle-outline",
                    label: "Profil & Akun",
                    onPress: () => navigation.navigate("AccountSettings"),
                },
            ],
        },
        {
            title: "Umum",
            data: [
                {
                    icon: "information-circle-outline",
                    label: "Tentang Aplikasi",
                    onPress: () => navigation.navigate("AboutApp"),
                },
                {
                    icon: "exit-outline",
                    label: "Keluar",
                    onPress: handleLogout,
                },
            ],
        },
    ];

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Pengaturan</Text>
            <ScrollView>
                {settingsSections.map((section, idx) => (
                    <View key={idx} style={styles.section}>
                        <Text style={styles.sectionTitle}>{section.title}</Text>
                        {section.data.map((item, index) => (
                            <TouchableOpacity
                                key={index}
                                onPress={item.onPress}
                                style={styles.itemContainer}
                                activeOpacity={0.7}
                            >
                                <Icon
                                    name={item.icon}
                                    size={24}
                                    color={item.label === "Keluar" ? "red" : "#333"}
                                />
                                <Text
                                    style={[
                                        styles.itemLabel,
                                        item.label === "Keluar" && { color: "red" },
                                    ]}
                                >
                                    {item.label}
                                </Text>
                                <Icon
                                    name="chevron-forward"
                                    size={20}
                                    color={item.label === "Keluar" ? "red" : "#333"}
                                />
                            </TouchableOpacity>
                        ))}
                    </View>
                ))}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 50,
        paddingHorizontal: 20,
        backgroundColor: "#0D92F4", // Flat warna, gak usah gradient
    },
    header: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 20,
        color: "#fff",
        textAlign: "center",
    },
    section: { marginBottom: 30 },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "600",
        marginBottom: 10,
        color: "#fff",
        borderBottomWidth: 1,
        borderBottomColor: "#fff",
        paddingBottom: 5,
    },
    itemContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#fff",
        paddingVertical: 15,
        paddingHorizontal: 15,
        borderRadius: 10,
        marginBottom: 10,
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1,
    },
    itemLabel: {
        flex: 1,
        fontSize: 16,
        marginLeft: 15,
        color: "#333",
    },
});

export default SettingScreen;