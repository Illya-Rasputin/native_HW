import type { Task } from "@/app/models/task";
import { FlatList, StyleSheet, Text, View } from "react-native";
import TaskItem from "./TaskItem";

type TaskListProps = {
  tasks: Task[];
  onToggleTask: (taskId: number) => void;
};

export default function TaskList({ tasks, onToggleTask }: TaskListProps) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>ODOT List</Text>

        <FlatList
          data={tasks}
          renderItem={({ item }) => (
            <TaskItem task={item} onToggle={onToggleTask} />
          )}
          initialNumToRender={4}
          keyExtractor={(task) => task.id.toString()}
          style={styles.list}
          contentContainerStyle={styles.taskList}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  card: {
    alignSelf: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 4,
    height: "82%",
    maxWidth: 430,
    paddingTop: 34,
    width: "86%",
  },
  title: {
    color: "#111827",
    fontSize: 28,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 24,
  },
  list: {
    flex: 1,
  },
  taskList: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
});