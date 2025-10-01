import React, { createContext, useState } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <AppContext.Provider value={{ selectedProject, setSelectedProject }}>
      {children}
    </AppContext.Provider>
  );
};