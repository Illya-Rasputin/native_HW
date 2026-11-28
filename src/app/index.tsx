import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { QuestionBox } from "../components/QuestionBox";
import questions from "../data/questions.json";
import {
  ANSWER_OPTIONS,
  type Answer,
  type Question,
} from "../models/question";
import { getTemperamentResult } from "../models/temperament";

const questionList: Question[] = questions;

type TestStage = "intro" | "test" | "result";

export default function Index() {
  const [stage, setStage] = useState<TestStage>("intro");
  const [answers, setAnswers] = useState<Partial<Record<string, Answer>>>({});

  const answeredCount = questionList.filter(
    (question) => answers[question.id] !== undefined,
  ).length;
  const score = questionList.reduce((total, question) => {
    const answer = answers[question.id];
    const option = ANSWER_OPTIONS.find((item) => item.value === answer);
    return total + (option?.points ?? 0);
  }, 0);
  const result = getTemperamentResult(score);

  function handleSelectAnswer(questionId: string, answer: Answer) {
    setAnswers((currentAnswers) => ({
      ...currentAnswers,
      [questionId]: answer,
    }));
  }

  function startTest() {
    setAnswers({});
    setStage("test");
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Тест на темперамент</Text>
        <Text style={styles.subtitle}>
          {stage === "intro"
            ? "Дай відповіді на запитання, щоб дізнатися свій результат."
            : stage === "test"
              ? "Обери відповідь, яка найбільше тобі підходить."
              : "Тест завершено."}
        </Text>
      </View>

      {stage === "intro" && (
        <View style={styles.panel}>
          <Text style={styles.panelText}>
            У тесті {questionList.length} запитань. Для кожного обери «Так»,
            «Іноді» або «Ні».
          </Text>
          <ActionButton label="Почати тест" onPress={startTest} />
        </View>
      )}

      {stage === "test" && (
        <>
          <Text style={styles.progress}>
            Відповіді: {answeredCount} із {questionList.length}
          </Text>
          {questionList.map((question) => (
            <QuestionBox
              key={question.id}
              question={question}
              selectedAnswer={answers[question.id]}
              onSelectAnswer={handleSelectAnswer}
            />
          ))}
          <ActionButton
            label="Завершити тест"
            onPress={() => setStage("result")}
            disabled={answeredCount !== questionList.length}
          />
          {answeredCount !== questionList.length && (
            <Text style={styles.helperText}>
              Дай відповіді на всі запитання, щоб завершити тест.
            </Text>
          )}
        </>
      )}

      {stage === "result" && (
        <View style={styles.panel}>
          <Text style={styles.resultLabel}>Твій результат</Text>
          <Text style={styles.resultTitle}>{result.title}</Text>
          <Text style={styles.resultValue}>
            {String(score).replace(".", ",")}{" "}
            <Text style={styles.scoreMax}>/ {questionList.length} балів</Text>
          </Text>
          <Text style={styles.resultRange}>{result.range}</Text>
          <Text style={styles.panelText}>
            {result.description}
          </Text>
          <Text style={styles.helperText}>
            «Так» — 1 бал, «Іноді» — 0,5 бала, «Ні» — 0 балів.
          </Text>
          <ActionButton label="Пройти тест ще раз" onPress={startTest} />
        </View>
      )}
    </ScrollView>
  );
}

type ActionButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
};

function ActionButton({ label, onPress, disabled = false }: ActionButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={[styles.button, disabled && styles.disabledButton]}
    >
      <Text style={styles.buttonText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F3F4F6",
    flexGrow: 1,
    padding: 20,
    paddingTop: 56,
  },
  header: {
    marginBottom: 22,
  },
  title: {
    color: "#111827",
    fontSize: 28,
    fontWeight: "700",
  },
  subtitle: {
    color: "#6B7280",
    fontSize: 15,
    lineHeight: 22,
    marginTop: 6,
  },
  panel: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E7EB",
    borderRadius: 16,
    borderWidth: 1,
    padding: 22,
  },
  panelText: {
    color: "#4B5563",
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 20,
    textAlign: "center",
  },
  progress: {
    color: "#4B5563",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 12,
  },
  button: {
    alignItems: "center",
    alignSelf: "stretch",
    backgroundColor: "#4338CA",
    borderRadius: 16,
    justifyContent: "center",
    minHeight: 50,
    paddingHorizontal: 18,
  },
  disabledButton: {
    backgroundColor: "#A5B4FC",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  helperText: {
    color: "#6B7280",
    fontSize: 14,
    marginTop: 10,
    textAlign: "center",
  },
  resultLabel: {
    color: "#3730A3",
    fontSize: 16,
    fontWeight: "600",
  },
  resultValue: {
    color: "#312E81",
    fontSize: 36,
    fontWeight: "700",
    marginVertical: 12,
  },
  resultTitle: {
    color: "#312E81",
    fontSize: 23,
    fontWeight: "700",
    marginTop: 16,
    textAlign: "center",
  },
  resultRange: {
    color: "#6366F1",
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 14,
  },
  scoreMax: {
    color: "#6366F1",
    fontSize: 18,
    fontWeight: "500",
  },
});
