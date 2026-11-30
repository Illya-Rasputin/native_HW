import { Task } from "@/app/models/task";
import { Pressable, StyleSheet, Text, View } from "react-native";

type TaskItemProps = {
  task: Task;
  onToggle?: (taskId: number) => void;
};

export default function TaskItem({ task, onToggle }: TaskItemProps) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: task.isDone }}
      onPress={() => onToggle?.(task.id)}
      style={styles.row}
    >
      <View style={[styles.check, task.isDone && styles.completedCheck]}>
        {task.isDone && <Text style={styles.checkMark}>✓</Text>}
      </View>

      <Text style={[styles.title, task.isDone && styles.completedTitle]}>
        {task.title}
      </Text>

      <Text style={styles.date}>{task.date}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    flexDirection: "row",
    marginBottom: 10,
    minHeight: 56,
    paddingHorizontal: 16,
  },
  check: {
    alignItems: "center",
    borderColor: "#D1D5DB",
    borderRadius: 20,
    borderWidth: 2,
    height: 20,
    justifyContent: "center",
    marginRight: 12,
    width: 20,
  },
  completedCheck: {
    backgroundColor: "#73D7C3",
    borderColor: "#73D7C3",
  },
  checkMark: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
  title: {
    color: "#111827",
    flex: 1,
    fontSize: 14,
    fontWeight: "700",
  },
  completedTitle: {
    color: "#374151",
  },
  date: {
    color: "#6B7280",
    fontSize: 12,
  },
});