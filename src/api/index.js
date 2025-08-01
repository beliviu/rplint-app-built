import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import { navigate } from "../RootNavigation";
import * as RootNavigation from "../RootNavigation";

const api = axios.create({
    baseURL: "https://rplint.rplcibione.id/api",
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
    },
});

api.interceptors.request.use(
    async (config) => {
        const token = await AsyncStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        if (error.response) {
            const { status } = error.response;

            if (status === 401) {
                await AsyncStorage.clear();

                setTimeout(() => {
                    RootNavigation.reset("Login");
                }, 100); 
            } else if (status === 500) {
                console.log("Server error 500.");
            } else {
                console.log(`Error status ${status}:`, error.response.data);
            }
        } else {
            console.log("Gagal konek ke server:", error.message);
        }
        return Promise.reject(error);
    }
);

export default api;
