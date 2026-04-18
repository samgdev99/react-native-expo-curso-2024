import { View } from "react-native";

export function Screen({ children }) {
    return (
        <View className="flex-1 bg-gray-800 pt-4 px-2">
            {children}
        </View>
    );
}