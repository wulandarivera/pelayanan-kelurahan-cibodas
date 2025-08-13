import React, { createContext, useContext } from 'react';
import { os, filesystem } from '@neutralinojs/lib';

const NeutralinoContext = createContext();

export const useNeutralino = () => {
  return useContext(NeutralinoContext);
};

export const NeutralinoProvider = ({ children }) => {
  const value = {
    os,
    filesystem,
  };

  return (
    <NeutralinoContext.Provider value={value}>
      {children}
    </NeutralinoContext.Provider>
  );
};
