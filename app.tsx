import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native";

type Question = {
  question: string;
  options: string[];
  answer: string;
};

const quizData: Question[] = [
  {
    question: "Qual é a capital do Brasil?",
    options: ["São Paulo", "Brasília", "Rio de Janeiro", "Salvador"],
    answer: "Brasília",
  },
  {
    question: "Quem pintou a Mona Lisa?",
    options: ["Van Gogh", "Leonardo da Vinci", "Picasso", "Michelangelo"],
    answer: "Leonardo da Vinci",
  },
  {
    question: "Qual é o planeta mais próximo do Sol?",
    options: ["Terra", "Vênus", "Mercúrio", "Marte"],
    answer: "Mercúrio",
  },
  {
    question: "Em que ano o homem pisou na Lua pela primeira vez?",
    options: ["1969", "1972", "1959", "1980"],
    answer: "1969",
  },
  {
    question: "Qual é o maior animal do mundo?",
    options: ["Elefante", "Baleia-Azul", "Tubarão-Branco", "Girafa"],
    answer: "Baleia-Azul",
  },
];

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleAnswer = (option: string) => {
    setSelectedOption(option);
    if (option === quizData[currentQuestion].answer) {
      setScore(score + 1);
    }
    setTimeout(() => {
      if (currentQuestion + 1 < quizData.length) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedOption(null);
      } else {
        setFinished(true);
      }
    }, 1000);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {!finished ? (
        <View style={styles.quizBox}>
          <Text style={styles.question}>
            {quizData[currentQuestion].question}
          </Text>
          {quizData[currentQuestion].options.map((option, index) => {
            const isSelected = option === selectedOption;
            const isCorrect = option === quizData[currentQuestion].answer;
            return (
              <TouchableOpacity
                key={index}
                style={[
                  styles.option,
                  isSelected && {
                    backgroundColor: isCorrect ? "#2ecc71" : "#e74c3c",
                  },
                ]}
                onPress={() => !selectedOption && handleAnswer(option)}
              >
                <Text style={styles.optionText}>{option}</Text>
              </TouchableOpacity>
            );
          })}
          <Text style={styles.progress}>
            Pergunta {currentQuestion + 1} de {quizData.length}
          </Text>
        </View>
      ) : (
        <View style={styles.quizBox}>
          <Text style={styles.question}>🎉 Quiz Finalizado!</Text>
          <Text style={styles.score}>
            Sua pontuação: {score} de {quizData.length}
          </Text>
          <TouchableOpacity
            style={[styles.option, { backgroundColor: "#3498db" }]}
            onPress={() => {
              setScore(0);
              setCurrentQuestion(0);
              setFinished(false);
              setSelectedOption(null);
            }}
          >
            <Text style={styles.optionText}>Reiniciar Quiz</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f2f2f2",
  },
  quizBox: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
    elevation: 5,
  },
  question: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  option: {
    backgroundColor: "#3498db",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  optionText: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
  },
  progress: {
    marginTop: 15,
    fontSize: 14,
    color: "#666",
    textAlign: "center",
  },
  score: {
    fontSize: 18,
    marginTop: 15,
    textAlign: "center",
  },
});

