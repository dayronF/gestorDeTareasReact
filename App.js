import React, { useEffect, useState } from 'react';
import { SafeAreaView, StyleSheet, Text, ScrollView, StatusBar } from 'react-native';

import { Header } from './src/components/Header';
import { TaskInput } from './src/components/TaskInput';
import { TaskItem } from './src/components/TaskItem';

export const App = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const initialTasks = [
      { id: '1', text: 'Finalizar la propuesta del proyecto', completed: false },
      { id: '2', text: 'Llamar al cliente por sus comentarios', completed: false },
      { id: '3', text: 'Comprar víveres para la cena', completed: false },
    ];

    setTasks(initialTasks);
  }, []);

  const handleAddTask = (text) => {
    const newTask = {
      id: Date.now().toString(),
      text,
      completed: false,
    };

    setTasks([newTask, ...tasks]);
  };

  const handleToggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const activeTasks = tasks.filter((task) => !task.completed);
  const completedTasks = tasks.filter((task) => task.completed);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />

      <Header />

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <TaskInput onAddTask={handleAddTask} />

        <Text style={styles.sectionTitle}>Tareas activas ({activeTasks.length})</Text>
        {activeTasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onDeleteTask={handleDeleteTask}
            onToggleTask={handleToggleTask}
          />
        ))}

        <Text style={[styles.sectionTitle, { marginTop: 16 }]}>
          Tareas completadas ({completedTasks.length})
        </Text>
        {completedTasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onDeleteTask={handleDeleteTask}
            onToggleTask={handleToggleTask}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContainer: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 12,
  },
});