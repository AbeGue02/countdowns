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
import { EditCountdownModal } from "../components/EditCountdownModal";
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
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editingCountdown, setEditingCountdown] =
    useState<CountdownItem | null>(null);

  const handleAddCountdown = (title: string, date: Date) => {
    const newCountdown: CountdownItem = {
      id: Date.now().toString(),
      title,
      targetDate: date,
    };
    setCountdowns([...countdowns, newCountdown]);
  };

  const handleEditCountdown = (countdown: CountdownItem) => {
    setEditingCountdown(countdown);
    setEditModalVisible(true);
  };

  const handleSaveEdit = (title: string, date: Date) => {
    if (editingCountdown) {
      setCountdowns(
        countdowns.map((c) =>
          c.id === editingCountdown.id ? { ...c, title, targetDate: date } : c,
        ),
      );
      setEditModalVisible(false);
      setEditingCountdown(null);
    }
  };

  const handleDeleteCountdown = () => {
    if (editingCountdown) {
      setCountdowns(countdowns.filter((c) => c.id !== editingCountdown.id));
      setEditModalVisible(false);
      setEditingCountdown(null);
    }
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
              onPress={() => handleEditCountdown(countdown)}
            />
          ))
        )}
      </ScrollView>

      <CreateCountdownModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={handleAddCountdown}
      />

      {editingCountdown && (
        <EditCountdownModal
          visible={editModalVisible}
          onClose={() => setEditModalVisible(false)}
          onSave={handleSaveEdit}
          onDelete={handleDeleteCountdown}
          initialTitle={editingCountdown.title}
          initialDate={editingCountdown.targetDate}
        />
      )}
    </View>
  );
}
