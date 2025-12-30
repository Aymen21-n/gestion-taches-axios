import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet
} from "react-native";
import axios from "axios";

export default function TasksScreen() {

  // 1️⃣ États
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  // 2️⃣ Appel API avec Axios
  const fetchTasks = async () => {
    try {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/todos"
      );

      // On limite à 20 tâches pour l'affichage
      setTasks(response.data.slice(0, 20));
    } catch (error) {
      console.log("Erreur lors du chargement :", error);
    } finally {
      setLoading(false);
    }
  };

  // 3️⃣ Chargement au montage
  useEffect(() => {
    fetchTasks();
  }, []);

  // 4️⃣ Affichage d’une tâche
  const renderItem = ({ item }) => (
    <View style={styles.task}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={item.completed ? styles.done : styles.notDone}>
        {item.completed ? "Terminée" : "Non terminée"}
      </Text>
    </View>
  );

  // 5️⃣ Rendu principal
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Liste des tâches</Text>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
        />
      )}
    </View>
  );
}

// 6️⃣ Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15
  },
  task: {
    backgroundColor: "#f2f2f2",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5
  },
  title: {
    fontSize: 16
  },
  done: {
    color: "green",
    fontWeight: "bold"
  },
  notDone: {
    color: "red",
    fontWeight: "bold"
  }
});
