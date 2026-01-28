import { Feather } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Countdown } from "../components/Countdown";
import { CountdownFormModal } from "../components/CountdownFormModal";
import { useTheme } from "../hooks/useTheme";

interface CountdownItem {
  id: string;
  title: string;
  targetDate: Date;
  emoji?: string;
}

export default function Index() {
  const { theme } = useTheme();
  const [countdowns, setCountdowns] = useState<CountdownItem[]>([]);
  const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
  const [editingCountdown, setEditingCountdown] =
    useState<CountdownItem | null>(null);

  useEffect(() => {
    loadCountdowns();
  }, []);

  const loadCountdowns = async () => {
    try {
      const storedCountdowns = await AsyncStorage.getItem("countdowns");
      if (storedCountdowns) {
        const parsed = JSON.parse(storedCountdowns).map((c: any) => ({
          ...c,
          targetDate: new Date(c.targetDate),
        }));
        setCountdowns(parsed);
      }
    } catch (error) {
      console.error("Failed to load countdowns:", error);
    }
  };

  const saveCountdowns = async (newCountdowns: CountdownItem[]) => {
    try {
      await AsyncStorage.setItem("countdowns", JSON.stringify(newCountdowns));
      setCountdowns(newCountdowns);
    } catch (error) {
      console.error("Failed to save countdowns:", error);
    }
  };

  const handleAddCountdown = (title: string, date: Date, emoji: string) => {
    const newCountdown: CountdownItem = {
      id: Date.now().toString(),
      title,
      targetDate: date,
      emoji,
    };
    saveCountdowns([...countdowns, newCountdown]);
  };

  const handleEditCountdown = (countdown: CountdownItem) => {
    setEditingCountdown(countdown);
    setModalMode("edit");
  };

  const handleSaveEdit = (title: string, date: Date, emoji: string) => {
    if (editingCountdown) {
      const updatedCountdowns = countdowns.map((c) =>
        c.id === editingCountdown.id
          ? { ...c, title, targetDate: date, emoji }
          : c,
      );
      saveCountdowns(updatedCountdowns);
      setModalMode(null);
      setEditingCountdown(null);
    }
  };

  const handleDeleteCountdown = () => {
    if (editingCountdown) {
      const updatedCountdowns = countdowns.filter(
        (c) => c.id !== editingCountdown.id,
      );
      saveCountdowns(updatedCountdowns);
      setModalMode(null);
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
          onPress={() => setModalMode("create")}
        >
          <Feather name="plus" size={28} color="#ffffff" />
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
              emoji={countdown.emoji}
              onPress={() => handleEditCountdown(countdown)}
            />
          ))
        )}
      </ScrollView>

      {modalMode && (
        <CountdownFormModal
          visible={!!modalMode}
          onClose={() => setModalMode(null)}
          onSave={modalMode === "create" ? handleAddCountdown : handleSaveEdit}
          onDelete={modalMode === "edit" ? handleDeleteCountdown : undefined}
          mode={modalMode}
          initialData={
            modalMode === "edit" && editingCountdown
              ? {
                  title: editingCountdown.title,
                  date: editingCountdown.targetDate,
                  emoji: editingCountdown.emoji,
                }
              : undefined
          }
        />
      )}
    </View>
  );
}
