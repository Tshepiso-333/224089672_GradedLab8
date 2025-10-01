import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, doc, updateDoc, arrayUnion, arrayRemove } from 'firebase/firestore';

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
const db = getFirestore(app);

export const getProjects = async () => {
  const projectsCol = collection(db, 'projects');
  const projectSnapshot = await getDocs(projectsCol);
  const projectList = projectSnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
  return projectList;
};

export const addTask = async (projectId, taskName) => {
  const projectRef = doc(db, 'projects', projectId);
  await updateDoc(projectRef, {
    tasks: arrayUnion(taskName)
  });
};

export const deleteTask = async (projectId, taskName) => {
  const projectRef = doc(db, 'projects', projectId);
  await updateDoc(projectRef, {
    tasks: arrayRemove(taskName)
  });
};