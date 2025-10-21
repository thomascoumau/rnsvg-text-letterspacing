import { StyleSheet } from "react-native";
import { Svg, Text } from "react-native-svg";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText>With number prop</ThemedText>
      <TextWithNumber />
      <ThemedText>With string prop</ThemedText>
      <TextWithString />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 100,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
});

const TextWithNumber = () => {
  return (
    <Svg fill={"black"} height="30%" width="30%" viewBox="0 0 100 100">
      <Text
        fill={"black"}
        fontFamily=""
        stroke={"black"}
        strokeWidth={1}
        fontSize={20}
        fontWeight="800"
        color={"black"}
        letterSpacing={20}
      >
        Test
      </Text>
    </Svg>
  );
};

const TextWithString = () => {
  return (
    <Svg fill={"black"} height="20%" width="20%" viewBox="0 0 100 100">
      <Text
        fill={"black"}
        fontFamily=""
        stroke={"black"}
        strokeWidth={1}
        fontSize={20}
        fontWeight="800"
        color={"black"}
        letterSpacing={"20"}
      >
        Test
      </Text>
    </Svg>
  );
};
