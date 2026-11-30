import { Controller, useForm } from "react-hook-form";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import type { Task } from "@/app/models/task";

type TaskFormValues = {
  title: string;
  date: string;
  priority: string;
};

type TaskFormProps = {
  visible: boolean;
  onCancel: () => void;
  onSubmit: (task: Omit<Task, "id" | "isDone">) => void;
};

export default function TaskForm({
  visible,
  onCancel,
  onSubmit,
}: TaskFormProps) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TaskFormValues>({
    defaultValues: {
      title: "",
      date: "Today",
      priority: "1",
    },
  });

  function closeForm() {
    reset();
    onCancel();
  }

  function submitForm(values: TaskFormValues) {
    onSubmit({
      title: values.title.trim(),
      date: values.date.trim(),
      priority: Number(values.priority),
    });
    reset();
  }

  return (
    <Modal
      animationType="slide"
      onRequestClose={closeForm}
      transparent
      visible={visible}
    >
      <View style={styles.overlay}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.keyboardAvoidingView}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.form}>
              <Text style={styles.heading}>Add a task</Text>

              <Text style={styles.label}>Task</Text>
              <Controller
                control={control}
                name="title"
                rules={{
                  validate: (value) =>
                    value.trim().length > 0 || "Enter a task name.",
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    autoCapitalize="sentences"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    placeholder="What do you need to do?"
                    placeholderTextColor="#9CA3AF"
                    style={[styles.input, errors.title && styles.inputInvalid]}
                    value={value}
                  />
                )}
              />
              {errors.title && (
                <Text style={styles.errorText}>{errors.title.message}</Text>
              )}

              <Text style={styles.label}>Date</Text>
              <Controller
                control={control}
                name="date"
                rules={{
                  validate: (value) =>
                    value.trim().length > 0 || "Enter a date.",
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    onBlur={onBlur}
                    onChangeText={onChange}
                    placeholder="e.g. Today or 30 Nov"
                    placeholderTextColor="#9CA3AF"
                    style={[styles.input, errors.date && styles.inputInvalid]}
                    value={value}
                  />
                )}
              />
              {errors.date && (
                <Text style={styles.errorText}>{errors.date.message}</Text>
              )}

              <Text style={styles.label}>Priority (1–5)</Text>
              <Controller
                control={control}
                name="priority"
                rules={{
                  validate: (value) => {
                    const priority = Number(value);
                    return (
                      (/^[1-5]$/.test(value) &&
                        priority >= 1 &&
                        priority <= 5) ||
                      "Choose a priority from 1 to 5."
                    );
                  },
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    keyboardType="number-pad"
                    maxLength={1}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    style={[
                      styles.input,
                      errors.priority && styles.inputInvalid,
                    ]}
                    value={value}
                  />
                )}
              />
              {errors.priority && (
                <Text style={styles.errorText}>
                  {errors.priority.message}
                </Text>
              )}

              <View style={styles.actions}>
                <Pressable
                  accessibilityRole="button"
                  onPress={closeForm}
                  style={[styles.actionButton, styles.cancelButton]}
                >
                  <Text style={styles.cancelText}>Cancel</Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  onPress={handleSubmit(submitForm)}
                  style={[styles.actionButton, styles.submitButton]}
                >
                  <Text style={styles.submitText}>Add task</Text>
                </Pressable>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    backgroundColor: "rgba(17, 24, 39, 0.45)",
    flex: 1,
  },
  keyboardAvoidingView: {
    flex: 1,
    justifyContent: "center",
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
  },
  form: {
    alignSelf: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    maxWidth: 430,
    padding: 22,
    width: "100%",
  },
  heading: {
    color: "#111827",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 18,
    textAlign: "center",
  },
  label: {
    color: "#374151",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 7,
    marginTop: 12,
  },
  input: {
    backgroundColor: "#F9FAFB",
    borderColor: "#D1D5DB",
    borderRadius: 10,
    borderWidth: 1,
    color: "#111827",
    fontSize: 16,
    minHeight: 48,
    paddingHorizontal: 13,
  },
  inputInvalid: {
    borderColor: "#DC2626",
  },
  errorText: {
    color: "#B91C1C",
    fontSize: 12,
    marginTop: 5,
  },
  actions: {
    flexDirection: "row",
    marginTop: 24,
  },
  actionButton: {
    alignItems: "center",
    borderRadius: 10,
    flex: 1,
    justifyContent: "center",
    minHeight: 48,
  },
  cancelButton: {
    backgroundColor: "#F3F4F6",
    marginRight: 10,
  },
  submitButton: {
    backgroundColor: "#5A91EE",
  },
  cancelText: {
    color: "#374151",
    fontSize: 15,
    fontWeight: "600",
  },
  submitText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
});
