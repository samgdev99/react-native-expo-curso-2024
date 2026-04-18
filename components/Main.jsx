import { useEffect, useState } from "react";

import { FlatList, View, ScrollView, ActivityIndicator } from "react-native";
import { getCharacters } from "../lib/dragonball";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AnimatedCharacterCard } from "./CharacterCard";
import { Logo } from "./Logo";
import { Link } from "expo-router";
import { Screen } from "./Screen";

export function Main() {
  const [characters, setCharacters] = useState([]);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    getCharacters().then((characters) => {
      setCharacters(characters);
    });
  }, []);

  return (
    <Screen>
      {characters.length === 0 ? (
        <ActivityIndicator color={"#fff"} size={"large"} />
      ) : (
        <FlatList
          data={characters}
          keyExtractor={(character) => character.id}
          renderItem={({ item, index }) => (
            <AnimatedCharacterCard character={item} index={index} />
          )}
        />
      )}
    </Screen>
  );
}
