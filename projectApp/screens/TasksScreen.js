import React, { useState, useEffect, useContext } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AppContext } from '../context/AppContext';
import { getProjects, addTask, deleteTask } from '../firebase/firebaseService';

function TasksScreen() {
  const { selectedProject, setSelectedProject } = useContext(AppContext);
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const navigation = useNavigation();

  useEffect(() => {
    if (selectedProject) {
      setTasks(selectedProject.tasks);

      const interval = setInterval(async () => {
        const projects = await getProjects();
        const project = projects.find(p => p.id === selectedProject.id);

        if (!project) {
          Alert.alert('Project Deleted', 'This project has been deleted.');
          navigation.navigate('Projects');
          setSelectedProject(null);
        } else {
          setTasks(project.tasks);
          setSelectedProject(project);
        }
      }, 2000);

      return () => clearInterval(interval);
    }
  }, [selectedProject]);

  const handleAddTask = async () => {
    if (newTask.trim() === '') {
      Alert.alert('Error', 'Please enter a task name');
      return;
    }

    await addTask(selectedProject.id, newTask);
    const projects = await getProjects();
    const updatedProject = projects.find(p => p.id === selectedProject.id);
    setSelectedProject(updatedProject);
    setTasks(updatedProject.tasks);
    setNewTask('');
  };

  const handleDeleteTask = async (index) => {
    await deleteTask(selectedProject.id, index);
    const projects = await getProjects();
    const updatedProject = projects.find(p => p.id === selectedProject.id);
    setSelectedProject(updatedProject);
    setTasks(updatedProject.tasks);
  };

  const renderTask = ({ item, index }) => (
    <View style={styles.taskItem}>
      <Text style={styles.taskText}>{item}</Text>
      <TouchableOpacity style={styles.deleteButton} onPress={() => handleDeleteTask(index)}>
        <Text style={styles.deleteButtonText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  if (!selectedProject) {
    return (
      <View style={styles.centerContainer}>
        <Text>Please select a project from the Projects tab</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.addTaskContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter new task"
          value={newTask}
          onChangeText={setNewTask}
        />
        <Button title="Add" onPress={handleAddTask} />
      </View>

      {tasks.length === 0 ? (
        <Text style={styles.noTasksText}>No tasks found for this project.</Text>
      ) : (
        <FlatList
          data={tasks}
          renderItem={renderTask}
          keyExtractor={(item, index) => index.toString()}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#f5f5f5'
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  addTaskContainer: {
    flexDirection: 'row',
    marginBottom: 15,
    gap: 10
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    backgroundColor: 'white'
  },
  taskItem: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  taskText: {
    fontSize: 16,
    flex: 1
  },
  deleteButton: {
    backgroundColor: '#ff4444',
    padding: 8,
    borderRadius: 5
  },
  deleteButtonText: {
    color: 'white',
    fontWeight: '600'
  },
  noTasksText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 30
  }
});

export default TasksScreen;