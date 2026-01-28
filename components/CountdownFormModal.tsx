import DateTimePicker from "@react-native-community/datetimepicker";
import { useEffect, useState } from "react";
import {
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useTheme } from "../hooks/useTheme";

interface CountdownModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (title: string, date: Date, emoji: string) => void;
  onDelete?: () => void;
  mode: "create" | "edit";
  initialData?: {
    title: string;
    date: Date;
    emoji?: string;
  };
}

export function CountdownFormModal({
  visible,
  onClose,
  onSave,
  onDelete,
  mode,
  initialData,
}: CountdownModalProps) {
  const { theme } = useTheme();
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(new Date());
  const [emoji, setEmoji] = useState("");
  const [isAllDay, setIsAllDay] = useState(false);

  const isEditMode = mode === "edit";

  useEffect(() => {
    if (visible) {
      if (isEditMode && initialData) {
        setTitle(initialData.title);
        setDate(initialData.date);
        setEmoji(initialData.emoji || "");
        const dateAtMidnight =
          initialData.date.getHours() === 0 &&
          initialData.date.getMinutes() === 0 &&
          initialData.date.getSeconds() === 0;
        setIsAllDay(dateAtMidnight);
      } else {
        setTitle("");
        setDate(new Date());
        setEmoji("");
        setIsAllDay(false);
      }
    }
  }, [visible, isEditMode, initialData]);

  const handleSave = () => {
    if (title.trim()) {
      const finalDate = isAllDay ? setToMidnight(date) : date;
      onSave(title, finalDate, emoji);
      onClose();
    }
  };

  const setToMidnight = (d: Date) => {
    const newDate = new Date(d);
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
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  const handleEmojiChange = (text: string) => {
    const emojiRegex =
      /(\u00a9|\u00ae|[\u2000-\u3300]|\ud83c[\ud000-\udfff]|\ud83d[\ud000-\udfff]|\ud83e[\ud000-\udfff])/g;
    if (emojiRegex.test(text) || text === "") {
      setEmoji(text);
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
      maxHeight: "90%",
    },
    contentContainer: {
      paddingHorizontal: 0,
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
    emojiInput: {
      backgroundColor: theme.colors.background,
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: 8,
      padding: 12,
      fontSize: 24,
      color: theme.colors.text,
      marginBottom: 20,
      textAlign: "center",
      width: 60,
    },
    switchRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 20,
    },
    dateDisplay: {
      backgroundColor: theme.colors.background,
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: 8,
      padding: 12,
      marginBottom: 12,
    },
    dateDisplayText: {
      fontSize: 16,
      color: theme.colors.text,
      textAlign: "center",
    },
    datePickerContainer: {
      marginBottom: 20,
      alignItems: "center",
      paddingHorizontal: 0,
    },
    buttonRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      gap: 12,
    },
    buttonRowRight: {
      flexDirection: "row",
      gap: 12,
      flex: 1,
    },
    button: {
      paddingVertical: 12,
      borderRadius: 8,
      alignItems: "center",
      justifyContent: "center",
      flex: 1,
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
          <ScrollView>
            <View style={styles.contentContainer}>
              <Text style={styles.modalTitle}>
                {isEditMode ? "Edit Countdown" : "New Countdown"}
              </Text>

              <Text style={styles.label}>Title</Text>
              <TextInput
                style={styles.input}
                value={title}
                onChangeText={setTitle}
                placeholder="Enter countdown title"
                placeholderTextColor={theme.colors.textSecondary}
              />

              <Text style={styles.label}>Emoji (optional)</Text>
              <TextInput
                style={styles.emojiInput}
                value={emoji}
                onChangeText={handleEmojiChange}
                placeholder="🎉"
                placeholderTextColor={theme.colors.textSecondary}
                maxLength={2}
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

              {Platform.OS === "android" && (
                <View style={styles.dateDisplay}>
                  <Text style={styles.dateDisplayText}>
                    {date.toLocaleDateString()}
                    {!isAllDay && ` ${date.toLocaleTimeString()}`}
                  </Text>
                </View>
              )}
            </View>

            <View style={styles.datePickerContainer}>
              <DateTimePicker
                value={date}
                mode={isAllDay ? "date" : "datetime"}
                display={Platform.OS === "ios" ? "inline" : "default"}
                onChange={handleDateChange}
                style={{ width: "100%" }}
              />
            </View>

            <View style={styles.contentContainer}>
              <View style={styles.buttonRow}>
                {isEditMode && onDelete ? (
                  <TouchableOpacity
                    style={[styles.button, styles.deleteButton]}
                    onPress={onDelete}
                  >
                    <Text style={styles.deleteButtonText}>Delete</Text>
                  </TouchableOpacity>
                ) : (
                  <View />
                )}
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
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}
