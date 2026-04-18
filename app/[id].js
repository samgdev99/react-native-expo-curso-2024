import { Link } from "expo-router";
import { View, Text, ActivityIndicator, ScrollView, Image } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { Screen } from "../components/Screen";
import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { getCharacterById } from "../lib/dragonball";
import { Ki } from "../components/Ki";

export default function Detail() {

    const { id } = useLocalSearchParams();
    const [characterInfo, setCharacterInfo] = useState(null);

    useEffect(() => {
        if (id) {
            getCharacterById(id).then((character) => {
                setCharacterInfo(character);
            });
        }
    }, [id]);

    return (
        <Screen>
            <Stack.Screen 
                options={{ 
                    headerTitle: `Detalle del personaje ${id}`,
                    headerStyle: { backgroundColor: "#ffee00" },
                    headerTintColor: "#fff",
                    headerLeft: () => {},
                    headerRight: () => {}, 
                    }} 
            />
            <View>
                {
                    characterInfo === null ? (
                        <ActivityIndicator color={"#fff"} size={"large"} />
                    ) : (
                        <ScrollView>
                            <View className="justify-center items-center text-center mb-4">
                                <Image 
                                    source={{ uri: characterInfo.image }} 
                                    style={{ width: 200, height: 300, borderRadius: 10, resizeMode: "contain" }} 
                                />
                            </View>
                            <Ki ki={characterInfo.ki} />
                            <Text className="text-white text-2xl font-bold">
                                Detalles del personaje {characterInfo.name}
                            </Text>
                            <Text className="text-white mt-4">
                                {characterInfo.description}
                            </Text>
                        </ScrollView>
                        
                    )
                }
            </View>
        </Screen>
        
    );
}