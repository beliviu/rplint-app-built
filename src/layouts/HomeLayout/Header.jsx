import { StyleSheet, Text, View, Image, Platform } from "react-native";
import React from "react";
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const Header = () => {
    return (
        <View style={styles.container}>
            <View style={styles.contentContainer}>
                <View style={styles.textContainer}>
                    <Text style={styles.greeting}>Selamat Datang</Text>
                    <Text style={styles.subText}>Sistem Presensi Digital</Text>
                </View>
                <View style={styles.iconContainer}>
                    <Icon name="bell-outline" size={24} color="#fff" />
                </View>
            </View>
            <Image
                source={require("../../../assets/icon.png")}
                style={styles.logo}
            />
        </View>
    );
};

export default Header;

const styles = StyleSheet.create({
    container: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: Platform.OS === 'ios' ? 50 : 30,
        paddingBottom: 20,
    },
    contentContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    textContainer: {
        flex: 1,
    },
    greeting: {
        color: 'white',
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    subText: {
        color: 'rgba(255, 255, 255, 0.8)',
        fontSize: 14,
    },
    iconContainer: {
        padding: 8,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
    },
    logo: {
        width: 40,
        height: 40,
        borderRadius: 8,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        padding: 5,
    },
});