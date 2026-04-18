import { View, Text } from "react-native";

export function Ki({ ki }) {

    const getKiColor = () => {
        const kiNum = Number(ki.replace(/\./g, ""));
        if (kiNum >= 50000) return "bg-green-600";
        if (kiNum >= 10000) return "bg-yellow-500";
        if (kiNum >= 1000)  return "bg-red-500";
        return "bg-gray-400";
    };
    
    const color = getKiColor();
    
    return (
        <View className={`w-40 h-10 rounded-full items-center justify-center ${color}`}>
            <Text className="text-white font-bold text-lg">
                Ki: {ki}
            </Text>
        </View>
    );
}