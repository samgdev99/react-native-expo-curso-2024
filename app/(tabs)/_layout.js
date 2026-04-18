import { FontAwesome } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { View } from "react-native";

export default function TabsLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: { backgroundColor: "#1f2937" },
                tabBarActiveTintColor: "#fff",
                tabBarInactiveTintColor: "#9ca3af",
            }}
        >
        <Tabs.Screen 
            name="index" 
            options={{ 
                title: "Inicio",
                tabBarIcon: ({color}) => <FontAwesome name="home" size={24} color={color} />
                }} 
        />
        <Tabs.Screen 
            name="about" 
            options={{ 
                title: "Acerca de",
                tabBarIcon: ({color}) => <FontAwesome name="info-circle" size={24} color={color} />
            }} 
        />
    </Tabs>);
}