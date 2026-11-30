import { SymbolView } from "expo-symbols";
import { useEffect, useState } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { Task } from "@/app/models/task";
import TaskForm from "@/app/components/TaskForm";
import TaskList from "./components/TaskList";

const api = "https://dummyjson.com/todos";

type ApiTodo = {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
};

type ApiResponse = {
  todos: ApiTodo[];
};

export default function Index() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isTaskFormVisible, setIsTaskFormVisible] = useState(false);

  useEffect(() => {
    let isActive = true;

    fetch(api)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Request failed (${response.status}).`);
        }
        return response.json();
      })
      .then((data: ApiResponse) => {
        if (!isActive) return;
        const apiTasks = data.todos.map((todo) => ({
          id: todo.id,
          title: todo.todo,
          date: "Today",
          priority: todo.userId,
          isDone: todo.completed,
        }));
        const apiTaskIds = new Set(apiTasks.map((task) => task.id));

        setTasks((currentTasks) => [
          ...apiTasks,
          ...currentTasks.filter((task) => !apiTaskIds.has(task.id)),
        ]);
      })
      .catch((error: unknown) => {
        if (isActive) {
          Alert.alert(
            "Unable to load tasks",
            error instanceof Error ? error.message : "Please try again.",
          );
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  function toggleTask(taskId: number) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, isDone: !task.isDone } : task,
      ),
    );
  }

  function addTask(taskData: Omit<Task, "id" | "isDone">) {
    setTasks((currentTasks) => {
      const id =
        currentTasks.reduce(
          (largestId, task) => Math.max(largestId, task.id),
          Date.now() - 1,
        ) + 1;
      return [...currentTasks, { ...taskData, id, isDone: false }];
    });
    setIsTaskFormVisible(false);
  }

  return (
    <View style={styles.screen}>
      <View style={styles.yellowBackdrop} />

      <TaskList tasks={tasks} onToggleTask={toggleTask} />

      <SafeAreaView edges={["bottom"]} style={styles.bottomSafeArea}>
        <View style={styles.bottomBar}>
          <SymbolView
            name={{
              ios: "list.bullet",
              android: "format_list_bulleted",
              web: "format_list_bulleted",
            }}
            size={22}
            tintColor="#AEB8C6"
          />
          <SymbolView
            name={{ ios: "clock", android: "schedule", web: "schedule" }}
            size={22}
            tintColor="#AEB8C6"
          />
          <Pressable
            accessibilityLabel="Add task"
            accessibilityRole="button"
            onPress={() => setIsTaskFormVisible(true)}
            style={styles.addButton}
          >
            <Text style={styles.addIcon}>+</Text>
          </Pressable>
          <SymbolView
            name={{ ios: "bell", android: "notifications_none", web: "notifications_none" }}
            size={22}
            tintColor="#AEB8C6"
          />
          <SymbolView
            name={{ ios: "person", android: "person_outline", web: "person_outline" }}
            size={22}
            tintColor="#AEB8C6"
          />
        </View>
      </SafeAreaView>

      <TaskForm
        visible={isTaskFormVisible}
        onCancel={() => setIsTaskFormVisible(false)}
        onSubmit={addTask}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: "#4775C4",
    flex: 1,
    overflow: "hidden",
  },
  yellowBackdrop: {
    backgroundColor: "#FFE5A8",
    height: 240,
    position: "absolute",
    right: 0,
    top: 0,
    width: "100%",
  },
  bottomSafeArea: {
    backgroundColor: "#FFFFFF",
  },
  bottomBar: {
    alignItems: "center",
    borderTopColor: "#EEF0F3",
    borderTopWidth: 1,
    flexDirection: "row",
    height: 72,
    justifyContent: "space-around",
    paddingHorizontal: 10,
  },
  addButton: {
    alignItems: "center",
    backgroundColor: "#5A91EE",
    borderRadius: 30,
    height: 60,
    justifyContent: "center",
    marginTop: -30,
    width: 60,
  },
  addIcon: {
    color: "#FFFFFF",
    fontSize: 38,
    lineHeight: 42,
  },
});
