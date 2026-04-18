import { Link } from "expo-router";
import { Pressable, ScrollView, Text } from "react-native";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Screen } from "../../components/Screen";

export default function About() {
    return (
        <Screen>
            <ScrollView>
                <Link asChild href="/">
                    <Pressable>
                        <FontAwesome name="home" size={24} color="white" />
                    </Pressable>
                </Link>
                <Text className="text-white text-lg mb-4">
                    This app was created as part of a React Native course. It showcases characters from the Dragon Ball universe, allowing users to explore their profiles and learn more about their abilities and backgrounds.
                </Text>
                <Text className="text-white text-lg mb-4">
                    The app is built using Expo and React Native, utilizing components like ScrollView for smooth navigation and a custom Ki component to display character power levels in a visually appealing way.
                </Text>
                <Text className="text-white text-lg mb-4">
                    Feel free to explore the characters and discover more about the Dragon Ball world!
                </Text>
            </ScrollView>
        </Screen>
        
    );
}