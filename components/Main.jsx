import { FlatList, StyleSheet } from "react-native";
import { getCharacters } from "../rickAndMorty";
import { useEffect, useState } from "react";
import { Alien } from "./Alien";
import { AnimatedCard } from "./Cards";

const numColumns = 3;

export default function Main() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await getCharacters();
        setCharacters(data);
      } catch (e) {
        setError(e?.message ?? "Error desconocido");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const renderItem = ({ item }) => (
    <AnimatedCard character={item} index={item.id} />
  );

  return (
    <>
      <Alien
        style={{
          color: "white",
          marginTop: 20,
          marginBottom: 10,
          width: 45,
          height: 45,
        }}
      />
      <FlatList
        data={characters}
        renderItem={renderItem}
        keyExtractor={(item) => String(item.id)}
        numColumns={numColumns}
        contentContainerStyle={styles.scrollContent}
        ListEmptyComponent={
          !loading ? null : undefined
        }
      />
    </>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    alignItems: "flex-start",
    paddingHorizontal: 8,
    paddingBottom: 40,
  },
});
