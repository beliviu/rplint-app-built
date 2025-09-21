import React from "react";
import {
    View,
    Text,
    Pressable,
    ScrollView,
    StyleSheet,
    Alert,
    Platform,
} from "react-native";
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
            <View style={styles.headerContainer}>
                <Text style={styles.header}>Pengaturan</Text>
                <View style={styles.headerUnderline} />
            </View>
            
            <ScrollView 
                contentContainerStyle={styles.scrollContainer}
                showsVerticalScrollIndicator={false}
            >
                {settingsSections.map((section, idx) => (
                    <View key={idx} style={styles.section}>
                        <Text style={styles.sectionTitle}>{section.title}</Text>
                        {section.data.map((item, index) => (
                            <Pressable
                                key={index}
                                onPress={item.onPress}
                                style={({ pressed }) => [
                                    styles.itemContainer,
                                    pressed && styles.itemPressed,
                                    item.label === "Keluar" && styles.logoutItem,
                                ]}
                                android_ripple={{ color: 'rgba(255,255,255,0.3)' }}
                            >
                                <Icon
                                    name={item.icon}
                                    size={24}
                                    color={item.label === "Keluar" ? "#FF3B30" : "#0D92F4"}
                                />
                                <Text
                                    style={[
                                        styles.itemLabel,
                                        item.label === "Keluar" && styles.logoutText,
                                    ]}
                                >
                                    {item.label}
                                </Text>
                                <Icon
                                    name="chevron-forward"
                                    size={20}
                                    color={item.label === "Keluar" ? "#FF3B30" : "#C7C7CC"}
                                />
                            </Pressable>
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
        backgroundColor: '#F8F9FA',
        paddingTop: Platform.OS === 'ios' ? 50 : 30,
    },
    headerContainer: {
        paddingHorizontal: 24,
        marginBottom: 24,
    },
    header: {
        fontSize: 32,
        fontWeight: '700',
        color: '#1D1D1D',
        marginBottom: 8,
    },
    headerUnderline: {
        height: 4,
        width: 60,
        backgroundColor: '#0D92F4',
        borderRadius: 2,
    },
    scrollContainer: {
        paddingHorizontal: 24,
        paddingBottom: 40,
    },
    section: {
        marginBottom: 32,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#8E8E93',
        marginBottom: 12,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    itemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        paddingVertical: 16,
        paddingHorizontal: 20,
        borderRadius: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    itemPressed: {
        backgroundColor: '#F0F8FF',
        transform: [{ scale: 0.98 }],
    },
    logoutItem: {
        backgroundColor: '#FFF5F5',
    },
    itemLabel: {
        flex: 1,
        fontSize: 16,
        marginLeft: 16,
        color: '#1D1D1D',
        fontWeight: '500',
    },
    logoutText: {
        color: '#FF3B30',
        fontWeight: '600',
    },
});

export default SettingScreen;