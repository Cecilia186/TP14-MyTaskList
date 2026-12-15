import { useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Task = {
  id: string;
  title: string;
  priority: "High" | "Medium" | "Low";
  completed: boolean;
};

type Filter = "All" | "Active" | "Completed";

export default function HomeScreen() {
  const [taskInput, setTaskInput] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [priority, setPriority] = useState<Task["priority"]>("Medium");
  const [filter, setFilter] = useState<Filter>("All");
  const [error, setError] = useState("");

  const addTask = () => {
    if (!taskInput.trim()) {
      setError("Please enter a task first!");
      return;
    }

    const newTask: Task = {
      id: Date.now().toString(),
      title: taskInput.trim(),
      priority,
      completed: false,
    };

    setTasks((previous) => [...previous, newTask]);
    setTaskInput("");
    setError("");
  };

  const deleteTask = (id: string) => {
    setTasks((previous) => previous.filter((task) => task.id !== id));
  };

  const toggleTask = (id: string) => {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "Active") return !task.completed;
    if (filter === "Completed") return task.completed;
    return true;
  });

  const completedCount = tasks.filter((task) => task.completed).length;

  const renderTask = ({ item }: { item: Task }) => (
    <View style={styles.taskCard}>
      <TouchableOpacity
        style={styles.taskContent}
        onPress={() => toggleTask(item.id)}
        activeOpacity={0.7}
      >
        <View
          style={[styles.checkCircle, item.completed && styles.checkedCircle]}
        >
          {item.completed && <Text style={styles.checkMark}>✓</Text>}
        </View>

        <View style={styles.taskInfo}>
          <Text
            style={[styles.taskTitle, item.completed && styles.completedText]}
          >
            {item.title}
          </Text>
          <Text style={styles.priorityText}>{item.priority} Priority</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => deleteTask(item.id)}
        style={styles.deleteArea}
      >
        <Text style={styles.deleteButton}>✕</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={0}
      >
        <View style={styles.header}>
          <Text style={styles.greeting}>HELLO, CECILIA!</Text>
          <Text style={styles.heading}>My Task List</Text>
          <Text style={styles.subtitle}>
            Make today a little more productive.
          </Text>
        </View>

        <View style={styles.inputCard}>
          <Text style={styles.sectionTitle}>Add New Task</Text>

          <TextInput
            style={styles.input}
            placeholder="What do you need to do?"
            placeholderTextColor="#AAA0B8"
            value={taskInput}
            onChangeText={(text) => {
              setTaskInput(text);
              setError("");
            }}
            returnKeyType="done"
            onSubmitEditing={addTask}
            blurOnSubmit={false}
            autoCorrect={false}
          />

          <Text style={styles.priorityLabel}>Priority</Text>

          <View style={styles.priorityContainer}>
            {(["High", "Medium", "Low"] as const).map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.priorityChip,
                  priority === item && styles.selectedPriority,
                ]}
                onPress={() => setPriority(item)}
              >
                <Text
                  style={[
                    styles.priorityChipText,
                    priority === item && styles.selectedPriorityText,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {error !== "" && <Text style={styles.errorText}>{error}</Text>}

          <TouchableOpacity
            style={styles.addButton}
            onPress={addTask}
            activeOpacity={0.8}
          >
            <Text style={styles.addButtonText}>+ Add Task</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          style={styles.taskList}
          data={filteredTasks}
          renderItem={renderTask}
          keyExtractor={(item) => item.id}
          keyboardShouldPersistTaps="always"
          keyboardDismissMode="none"
          showsVerticalScrollIndicator
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <View>
              <View style={styles.progressCard}>
                <Text style={styles.progressLabel}>YOUR PROGRESS</Text>
                <Text style={styles.progressNumber}>
                  {completedCount} / {tasks.length}
                </Text>
                <Text style={styles.progressDescription}>
                  Tasks completed today
                </Text>
              </View>

              <View style={styles.listHeader}>
                <Text style={styles.sectionTitle}>My Tasks</Text>
                <Text style={styles.totalText}>{tasks.length} Total</Text>
              </View>

              <View style={styles.filterContainer}>
                {(["All", "Active", "Completed"] as const).map((item) => (
                  <TouchableOpacity
                    key={item}
                    style={[
                      styles.filterButton,
                      filter === item && styles.activeFilter,
                    ]}
                    onPress={() => setFilter(item)}
                  >
                    <Text
                      style={[
                        styles.filterText,
                        filter === item && styles.activeFilterText,
                      ]}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyEmoji}>✦</Text>
              <Text style={styles.emptyTitle}>Nothing here yet!</Text>
              <Text style={styles.emptySubtitle}>
                Add a task and start being productive.
              </Text>
            </View>
          }
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F5FC",
  },
  keyboard: {
    flex: 1,
    paddingHorizontal: 22,
  },
  header: {
    marginTop: 10,
    marginBottom: 14,
  },
  greeting: {
    color: "#9575CD",
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  heading: {
    color: "#392B4F",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 4,
  },
  subtitle: {
    color: "#968BA3",
    fontSize: 12,
    marginTop: 3,
  },
  sectionTitle: {
    color: "#392B4F",
    fontSize: 17,
    fontWeight: "bold",
  },
  inputCard: {
    backgroundColor: "#FFFFFF",
    padding: 14,
    borderRadius: 16,
    marginBottom: 12,
  },
  input: {
    backgroundColor: "#F8F5FC",
    padding: 13,
    borderRadius: 10,
    fontSize: 13,
    color: "#392B4F",
    marginTop: 10,
  },
  priorityLabel: {
    color: "#625474",
    fontSize: 12,
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 7,
  },
  priorityContainer: {
    flexDirection: "row",
    gap: 8,
  },
  priorityChip: {
    paddingVertical: 8,
    paddingHorizontal: 17,
    borderRadius: 20,
    backgroundColor: "#F1EDF7",
  },
  selectedPriority: {
    backgroundColor: "#8064AE",
  },
  priorityChipText: {
    color: "#766987",
    fontSize: 12,
    fontWeight: "600",
  },
  selectedPriorityText: {
    color: "#FFFFFF",
  },
  errorText: {
    color: "#D9536F",
    fontSize: 12,
    marginTop: 8,
  },
  addButton: {
    backgroundColor: "#8064AE",
    padding: 13,
    borderRadius: 11,
    alignItems: "center",
    marginTop: 12,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 14,
  },
  taskList: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 30,
    flexGrow: 1,
  },
  progressCard: {
    backgroundColor: "#8064AE",
    padding: 17,
    borderRadius: 18,
    marginBottom: 18,
  },
  progressLabel: {
    color: "#E7DDF5",
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 1.5,
  },
  progressNumber: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 5,
  },
  progressDescription: {
    color: "#E7DDF5",
    fontSize: 12,
    marginTop: 2,
  },
  listHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalText: {
    color: "#968BA3",
    fontSize: 12,
  },
  filterContainer: {
    flexDirection: "row",
    gap: 9,
    marginTop: 12,
    marginBottom: 12,
  },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    backgroundColor: "#EDE7F5",
  },
  activeFilter: {
    backgroundColor: "#8064AE",
  },
  filterText: {
    color: "#766987",
    fontSize: 12,
  },
  activeFilterText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  taskCard: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 14,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  taskContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  checkCircle: {
    width: 23,
    height: 23,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#B9A6D5",
    alignItems: "center",
    justifyContent: "center",
  },
  checkedCircle: {
    backgroundColor: "#8064AE",
    borderColor: "#8064AE",
  },
  checkMark: {
    color: "#FFFFFF",
    fontSize: 13,
  },
  taskInfo: {
    marginLeft: 12,
    flex: 1,
  },
  taskTitle: {
    color: "#392B4F",
    fontSize: 14,
    fontWeight: "600",
  },
  completedText: {
    textDecorationLine: "line-through",
    color: "#AAA0B8",
  },
  priorityText: {
    color: "#968BA3",
    fontSize: 11,
    marginTop: 4,
  },
  deleteArea: {
    padding: 5,
  },
  deleteButton: {
    color: "#D17D91",
    fontSize: 17,
    paddingHorizontal: 8,
  },
  emptyContainer: {
    alignItems: "center",
    paddingVertical: 25,
  },
  emptyEmoji: {
    color: "#B9A6D5",
    fontSize: 30,
  },
  emptyTitle: {
    color: "#625474",
    fontSize: 15,
    fontWeight: "bold",
    marginTop: 8,
  },
  emptySubtitle: {
    color: "#AAA0B8",
    fontSize: 12,
    marginTop: 5,
    textAlign: "center",
  },
});
