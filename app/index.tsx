import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useTheme } from "../hooks/useTheme";

export default function Index() {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      paddingTop: 60,
      paddingHorizontal: 20,
      paddingBottom: 20,
      backgroundColor: theme.colors.background,
    },
    title: {
      color: theme.colors.text,
      fontSize: 32,
      fontWeight: "bold",
    },
    scrollContent: {
      padding: 20,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Countdowns</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* countdown components will go here */}
      </ScrollView>
    </View>
  );
}
