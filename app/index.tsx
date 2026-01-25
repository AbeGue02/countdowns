import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Countdown } from "../components/Countdown";
import { CreateCountdownModal } from "../components/CreateCountdownModal";
import { useTheme } from "../hooks/useTheme";

interface CountdownItem {
  id: string;
  title: string;
  targetDate: Date;
}

export default function Index() {
  const { theme } = useTheme();
  const [countdowns, setCountdowns] = useState<CountdownItem[]>([]);
  const [modalVisible, setModalVisible] = useState(false);

  const handleAddCountdown = (title: string, date: Date) => {
    const newCountdown: CountdownItem = {
      id: Date.now().toString(),
      title,
      targetDate: date,
    };
    setCountdowns([...countdowns, newCountdown]);
  };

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
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    title: {
      color: theme.colors.text,
      fontSize: 32,
      fontWeight: "bold",
    },
    addButton: {
      backgroundColor: theme.colors.primary,
      width: 44,
      height: 44,
      borderRadius: 22,
      justifyContent: "center",
      alignItems: "center",
    },
    addButtonText: {
      color: "#ffffff",
      fontSize: 28,
      fontWeight: "300",
    },
    scrollContent: {
      padding: 20,
    },
    emptyText: {
      color: theme.colors.textSecondary,
      fontSize: 16,
      textAlign: "center",
      marginTop: 40,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Countdowns</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {countdowns.length === 0 ? (
          <Text style={styles.emptyText}>
            Tap + to create your first countdown
          </Text>
        ) : (
          countdowns.map((countdown) => (
            <Countdown
              key={countdown.id}
              title={countdown.title}
              targetDate={countdown.targetDate}
            />
          ))
        )}
      </ScrollView>

      <CreateCountdownModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={handleAddCountdown}
      />
    </View>
  );
}
