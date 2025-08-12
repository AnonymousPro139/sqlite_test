import { Button, StyleSheet, Text, View } from "react-native";

import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { IconSymbol } from "@/components/ui/IconSymbol";
import { useSQLiteContext } from "expo-sqlite";
import { useState } from "react";
import { getPrivateGroupByUserId } from "../../sqlite/find";

export default function TabTwoScreen() {
  const db = useSQLiteContext();
  const [data, setData] = useState([]);

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#D0D0D0", dark: "#353636" }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="chevron.left.forwardslash.chevron.right"
          style={styles.headerImage}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Explore</ThemedText>
      </ThemedView>

      <Button
        title="Get user id 1"
        onPress={async () => {
          try {
            const res = await getPrivateGroupByUserId(db, 3);
            console.log("GETPRIVATEGROP:", res);
            setData(res);
          } catch (err) {
            console.log("err", err);
          }
        }}
      />

      <View>
        {data.map((el: any, index) => {
          return <Text key={index}>{el.name}</Text>;
        })}
      </View>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: "#808080",
    bottom: -90,
    left: -35,
    position: "absolute",
  },
  titleContainer: {
    flexDirection: "row",
    gap: 8,
  },
});
