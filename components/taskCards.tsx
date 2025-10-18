import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

type TaskCardsProps = {
  title: string;
  index: number;
  onComplete: (index: number) => void;
};

const TaskCards: React.FC<TaskCardsProps> = ({ title, index, onComplete }) => {
  return (
    <View style={styles.card}>
      <Text>{index + 1}. {title}</Text>
      <TouchableOpacity onPress={() => onComplete(index)}>
        <Text style={styles.completeText}>Complete</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 10,
    marginVertical: 5,
    backgroundColor: '#f9f9f9',
    borderRadius: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  completeText: {
    color: 'blue',
    fontWeight: 'bold',
  },
});

export default TaskCards;
