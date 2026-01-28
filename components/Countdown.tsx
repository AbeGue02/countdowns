import { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useTheme } from "../hooks/useTheme";

interface CountdownProps {
  targetDate: Date;
  title: string;
  emoji?: string;
  onPress?: () => void;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
}

export function Countdown({
  targetDate,
  title,
  emoji,
  onPress,
}: CountdownProps) {
  const { theme } = useTheme();
  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>(
    calculateTimeRemaining(targetDate),
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeRemaining(calculateTimeRemaining(targetDate));
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const styles = StyleSheet.create({
    container: {
      backgroundColor: theme.colors.card,
      borderRadius: 12,
      padding: 16,
      borderWidth: 1,
      borderColor: theme.colors.cardBorder,
      marginBottom: 16,
    },
    title: {
      fontSize: 18,
      fontWeight: "600",
      color: theme.colors.text,
      marginBottom: 12,
    },
    timeContainer: {
      flexDirection: "row",
      justifyContent: "space-around",
    },
    timeBlock: {
      alignItems: "center",
    },
    timeValue: {
      fontSize: 32,
      fontWeight: "bold",
      color: theme.colors.primary,
    },
    timeLabel: {
      fontSize: 12,
      color: theme.colors.textSecondary,
      marginTop: 4,
    },
    expiredText: {
      fontSize: 16,
      color: theme.colors.textSecondary,
      fontStyle: "italic",
    },
  });

  if (timeRemaining.isExpired) {
    return (
      <TouchableOpacity style={styles.container} onPress={onPress}>
        <Text style={styles.title}>
          {emoji && `${emoji} `}
          {title}
        </Text>
        <Text style={styles.expiredText}>This event has passed</Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={[styles.container, { flexDirection: "row", alignItems: "center" }]}
      onPress={onPress}
    >
      {emoji && <Text style={{ fontSize: 40, marginRight: 16 }}>{emoji}</Text>}
      <View style={{ flex: 1 }}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <View style={styles.timeContainer}>
          <View style={styles.timeBlock}>
            <Text style={styles.timeValue}>{timeRemaining.days}</Text>
            <Text style={styles.timeLabel}>Days</Text>
          </View>
          <View style={styles.timeBlock}>
            <Text style={styles.timeValue}>{timeRemaining.hours}</Text>
            <Text style={styles.timeLabel}>Hours</Text>
          </View>
          <View style={styles.timeBlock}>
            <Text style={styles.timeValue}>{timeRemaining.minutes}</Text>
            <Text style={styles.timeLabel}>Minutes</Text>
          </View>
          <View style={styles.timeBlock}>
            <Text style={styles.timeValue}>{timeRemaining.seconds}</Text>
            <Text style={styles.timeLabel}>Seconds</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

function calculateTimeRemaining(targetDate: Date): TimeRemaining {
  const now = new Date().getTime();
  const target = targetDate.getTime();
  const difference = target - now;

  if (difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isExpired: true,
    };
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
  );
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);

  return {
    days,
    hours,
    minutes,
    seconds,
    isExpired: false,
  };
}
