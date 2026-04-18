import { Link, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View, Text } from "react-native";
import { Logo } from "../components/Logo";

export default function Layout() {
    return (
        <View className="flex-1">
            <Stack
                screenOptions={{
                    headerStyle: { backgroundColor: "#1f2937" },
                    headerTintColor: "#fff",
                    headerTitle: "",
                    headerLeft: () => <Logo size={50}/>,
                    headerRight: () => 
                        <Link href="/about" className="text-blue-600 text-lg">
                            Ir al about
                        </Link>
                            
                }} 
            />
        </View>
    );
}