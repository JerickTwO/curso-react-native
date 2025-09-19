import { useEffect, useRef } from "react";
import { StyleSheet, Dimensions, View, Image, Text, Animated } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
export const Card = ({ character, numColumns = 3 }) => {
  const screenWidth = Dimensions.get("window").width;
  const cardMargin = 10;
  const cardWidth = (screenWidth - cardMargin * numColumns * 2) / numColumns;
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        { paddingTop: insets.top, paddingBottom: insets.bottom },
        styles.card,
        { width: cardWidth },
      ]}
    >
      <Image source={{ uri: character.icon_url }} style={styles.image} />
      <Text style={styles.name}>{character.name}</Text>
      {(() => {
        const g = (character?.gender ?? "").toString().toLowerCase();
        const color = g === "male" ? "#4da3ff" : g === "female" ? "#ff66cc" : "#747070ff";
        return <Text style={[styles.gender, { color }]}>{character.gender}</Text>;
      })()}
    </View>
  );
};

export function AnimatedCard({character, index}){
    const opacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(opacity, {
            toValue: 1,
            duration: 500,
            delay: index * 75,
            useNativeDriver: true,
        }).start();
    }, [opacity, index]);

    return (
        <Animated.View style={{opacity}}>
            <Card character={character} />
        </Animated.View>
    )
}
const styles = StyleSheet.create({
  scrollContent: {
    alignItems: "flex-start",
  },
  name: {
    color: "#ffffffff",
    textAlign: "center",
  },
  gender: {
    color: "#ffd000ff",
    textAlign: "center",
  },
  card: {
    backgroundColor: "#000000",
    borderRadius: 10,
    margin: 5,
    alignItems: "center",
    minWidth: 0,
    flexGrow: 1,
  },
  image: {
    width: 100,
    height: 110,
    borderRadius: 15,
    resizeMode: "cover",
    marginBottom: 10,
  },
});
