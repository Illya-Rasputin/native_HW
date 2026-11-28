import { Pressable, StyleSheet, Text, View } from "react-native";
import { ANSWER_OPTIONS, type Answer, type Question } from "../models/question";

type QuestionBoxProps = {
  question: Question;
  selectedAnswer?: Answer;
  onSelectAnswer: (questionId: string, answer: Answer) => void;
};

export function QuestionBox({
  question,
  selectedAnswer,
  onSelectAnswer,
}: QuestionBoxProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.number}>Питання {question.number}</Text>
      <Text style={styles.question}>{question.text}</Text>
      <View style={styles.options}>
        {ANSWER_OPTIONS.map((option) => {
          const isSelected = selectedAnswer === option.value;

          return (
            <Pressable
              key={option.value}
              accessibilityRole="radio"
              accessibilityState={{ checked: isSelected }}
              onPress={() => onSelectAnswer(question.id, option.value)}
              style={[styles.option, isSelected && styles.selectedOption]}
            >
              <Text
                style={[
                  styles.optionText,
                  isSelected && styles.selectedOptionText,
                ]}
              >
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E7EB",
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 14,
    padding: 18,
  },
  question: {
    color: "#172033",
    fontSize: 17,
    fontWeight: "600",
    lineHeight: 24,
    marginBottom: 16,
  },
  number: {
    color: "#6366F1",
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 6,
  },
  options: {
    flexDirection: "row",
    gap: 8,
  },
  option: {
    alignItems: "center",
    borderColor: "#D1D5DB",
    borderRadius: 10,
    borderWidth: 1,
    flex: 1,
    justifyContent: "center",
    minHeight: 44,
    paddingHorizontal: 8,
  },
  selectedOption: {
    backgroundColor: "#4338CA",
    borderColor: "#4338CA",
  },
  optionText: {
    color: "#374151",
    fontSize: 14,
    fontWeight: "500",
  },
  selectedOptionText: {
    color: "#FFFFFF",
  },
});
