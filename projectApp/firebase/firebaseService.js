import { initializeApp } from 'firebase/app';
import { getDatabase, ref, get, set, push, remove } from 'firebase/database';

// Replace with your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAcoliTJGMTc-c_yS_QiTD3LCPcZSp3gcg",
  authDomain: "projectapp-570f7.firebaseapp.com",
  projectId: "projectapp-570f7",
  storageBucket: "projectapp-570f7.firebasestorage.app",
  messagingSenderId: "327984946025",
  appId: "1:327984946025:web:f43c75744dc85900c2bbf8"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export const getProjects = async () => {
  const projectsRef = ref(db, 'projects');
  const snapshot = await get(projectsRef);
  
  if (snapshot.exists()) {
    const data = snapshot.val();
    const projectList = Object.keys(data).map(key => ({
      id: key,
      name: data[key].name,
      tasks: data[key].tasks ? Object.values(data[key].tasks) : []
    }));
    return projectList;
  }
  return [];
};

export const addTask = async (projectId, taskName) => {
  const tasksRef = ref(db, `projects/${projectId}/tasks`);
  const snapshot = await get(tasksRef);
  
  let tasks = [];
  if (snapshot.exists()) {
    tasks = Object.values(snapshot.val());
  }
  
  tasks.push(taskName);
  await set(tasksRef, tasks);
};

export const deleteTask = async (projectId, taskIndex) => {
  const tasksRef = ref(db, `projects/${projectId}/tasks`);
  const snapshot = await get(tasksRef);
  
  if (snapshot.exists()) {
    let tasks = Object.values(snapshot.val());
    tasks.splice(taskIndex, 1);
    await set(tasksRef, tasks);
  }
};