import { Text, View, StyleSheet, TextInput, Keyboard } from "react-native";
import { useState, useEffect } from "react";
import Buttons from "@/components/Buttons";
import TaskCards from "@/components/taskCards";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Index() {
  const [Inputs, setInput] = useState<string>("");
  const [TaskItems, setTaskItems] = useState<string[]>([]);

  // Load tasks from AsyncStorage when the component mounts
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const storedTasks = await AsyncStorage.getItem("tasks");
        if (storedTasks !== null) {
          setTaskItems(JSON.parse(storedTasks));
        }
      } catch (error) {
        console.error("Failed to load tasks", error);
      }
    };
    loadTasks();
  }, []);

  // Save tasks to AsyncStorage
  const saveTasks = async (tasks: string[]) => {
    try {
      await AsyncStorage.setItem("tasks", JSON.stringify(tasks));
    } catch (error) {
      console.error("Failed to save tasks", error);
    }
  };

  const handleTaskItems = () => {
    const updatedTasks = [...TaskItems, Inputs];
    setTaskItems(updatedTasks);
    setInput("");
    saveTasks(updatedTasks); // Save the updated list of tasks
    Keyboard.dismiss();
  };

  const completedTask = (index: number) => {
    const updatedTasks = TaskItems.filter((_, key) => key !== index);
    setTaskItems(updatedTasks);
    saveTasks(updatedTasks); // Save the updated list of tasks
  };

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.header}>Schedule</Text>
      </View>
      <View>
        {TaskItems.map((item, index) => (
          <TaskCards key={index} title={item} index={index} onComplete={() => completedTask(index)} />
        ))}
      </View>
      <View style={styles.footer}>
        <TextInput
          style={styles.input}
          placeholder="Type here..."
          value={Inputs}
          onChangeText={(text) => setInput(text)}
        />
        <Buttons title="Add" Onpress={handleTaskItems} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    padding: 16,
  },
  header: {
    fontSize: 24,
    alignSelf: "center",
    fontWeight: "bold",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 16,
    borderTopWidth: 1,
    borderColor: "#ccc",
  },
  input: {
    flex: 0.9,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
  },
});
