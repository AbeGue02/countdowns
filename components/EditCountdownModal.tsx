import DateTimePicker from "@react-native-community/datetimepicker";
import { useEffect, useState } from "react";
import {
    Modal,
    Platform,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useTheme } from "../hooks/useTheme";

interface EditCountdownModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (title: string, date: Date) => void;
  onDelete: () => void;
  initialTitle: string;
  initialDate: Date;
}

export function EditCountdownModal({
  visible,
  onClose,
  onSave,
  onDelete,
  initialTitle,
  initialDate,
}: EditCountdownModalProps) {
  const { theme } = useTheme();
  const [title, setTitle] = useState(initialTitle);
  const [date, setDate] = useState(initialDate);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isAllDay, setIsAllDay] = useState(false);

  useEffect(() => {
    if (visible) {
      setTitle(initialTitle);
      setDate(initialDate);
      // Check if the date is at midnight (all-day event)
      const dateAtMidnight =
        initialDate.getHours() === 0 &&
        initialDate.getMinutes() === 0 &&
        initialDate.getSeconds() === 0;
      setIsAllDay(dateAtMidnight);
    }
  }, [visible, initialTitle, initialDate]);

  const handleSave = () => {
    if (title.trim()) {
      const finalDate = isAllDay ? setToMidnight(date) : date;
      onSave(title, finalDate);
      onClose();
    }
  };

  const setToMidnight = (date: Date) => {
    const newDate = new Date(date);
    newDate.setHours(0, 0, 0, 0);
    return newDate;
  };

  const handleAllDayToggle = (value: boolean) => {
    setIsAllDay(value);
    if (value) {
      setDate(setToMidnight(date));
    }
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === "ios");
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  const styles = StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      justifyContent: "center",
      alignItems: "center",
      padding: 20,
    },
    modalContainer: {
      backgroundColor: theme.colors.card,
      borderRadius: 16,
      padding: 24,
      width: "100%",
      maxWidth: 400,
      borderWidth: 1,
      borderColor: theme.colors.cardBorder,
    },
    modalTitle: {
      fontSize: 24,
      fontWeight: "bold",
      color: theme.colors.text,
      marginBottom: 20,
    },
    label: {
      fontSize: 16,
      fontWeight: "600",
      color: theme.colors.text,
      marginBottom: 8,
    },
    input: {
      backgroundColor: theme.colors.background,
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: 8,
      padding: 12,
      fontSize: 16,
      color: theme.colors.text,
      marginBottom: 20,
    },
    switchRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 20,
    },
    dateButton: {
      backgroundColor: theme.colors.background,
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: 8,
      padding: 12,
      marginBottom: 20,
    },
    dateButtonText: {
      fontSize: 16,
      color: theme.colors.text,
    },
    buttonRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 12,
    },
    buttonRowRight: {
      flexDirection: "row",
      gap: 12,
    },
    button: {
      paddingVertical: 12,
      paddingHorizontal: 20,
      borderRadius: 8,
      minWidth: 80,
      alignItems: "center",
    },
    deleteButton: {
      backgroundColor: "#ff3b30",
    },
    cancelButton: {
      backgroundColor: theme.colors.background,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    saveButton: {
      backgroundColor: theme.colors.primary,
    },
    buttonText: {
      fontSize: 16,
      fontWeight: "600",
      color: theme.colors.text,
    },
    deleteButtonText: {
      fontSize: 16,
      fontWeight: "600",
      color: "#ffffff",
    },
    saveButtonText: {
      fontSize: 16,
      fontWeight: "600",
      color: "#ffffff",
    },
  });

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>Edit Countdown</Text>

          <Text style={styles.label}>Title</Text>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            placeholder="Enter countdown title"
            placeholderTextColor={theme.colors.textSecondary}
          />

          <View style={styles.switchRow}>
            <Text style={styles.label}>All-day</Text>
            <Switch
              value={isAllDay}
              onValueChange={handleAllDayToggle}
              trackColor={{
                false: theme.colors.border,
                true: theme.colors.primary,
              }}
              thumbColor="#ffffff"
            />
          </View>

          <Text style={styles.label}>Target Date</Text>
          <TouchableOpacity
            style={styles.dateButton}
            onPress={() => setShowDatePicker(true)}
          >
            <Text style={styles.dateButtonText}>
              {date.toLocaleDateString()}
              {!isAllDay && ` ${date.toLocaleTimeString()}`}
            </Text>
          </TouchableOpacity>

          {showDatePicker && (
            <DateTimePicker
              value={date}
              mode={isAllDay ? "date" : "datetime"}
              display="default"
              onChange={handleDateChange}
            />
          )}

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.button, styles.deleteButton]}
              onPress={onDelete}
            >
              <Text style={styles.deleteButtonText}>Delete</Text>
            </TouchableOpacity>
            <View style={styles.buttonRowRight}>
              <TouchableOpacity
                style={[styles.button, styles.cancelButton]}
                onPress={onClose}
              >
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.saveButton]}
                onPress={handleSave}
              >
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}
