import React, { useState, useEffect, useContext } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AppContext } from '../context/AppContext';
import { getProjects } from '../firebase/firebaseService';

function ProjectsScreen() {
  const [projects, setProjects] = useState([]);
  const { setSelectedProject } = useContext(AppContext);
  const navigation = useNavigation();

  useEffect(() => {
    loadProjects();
    const interval = setInterval(loadProjects, 2000);
    return () => clearInterval(interval);
  }, []);

  const loadProjects = async () => {
    const data = await getProjects();
    setProjects(data);
  };

  const handleProjectPress = (project) => {
    setSelectedProject(project);
    navigation.navigate('Tasks');
  };

  const renderProject = ({ item }) => (
    <TouchableOpacity style={styles.projectItem} onPress={() => handleProjectPress(item)}>
      <Text style={styles.projectName}>{item.name}</Text>
      <Text style={styles.taskCount}>{item.tasks.length} tasks</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={projects}
        renderItem={renderProject}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#f5f5f5'
  },
  projectItem: {
    backgroundColor: 'white',
    padding: 20,
    marginBottom: 10,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  projectName: {
    fontSize: 18,
    fontWeight: '600'
  },
  taskCount: {
    fontSize: 14,
    color: '#666'
  }
});

export default ProjectsScreen;