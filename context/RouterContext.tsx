import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { ViewName } from '../types';

interface RouterContextType {
  currentView: ViewName;
  viewParams: any;
  navigateTo: (view: ViewName, params?: any) => void;
}

const RouterContext = createContext<RouterContextType | undefined>(undefined);

export const RouterProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentView, setCurrentView] = useState<ViewName>('HOME');
  const [viewParams, setViewParams] = useState<any>({});

  const navigateTo = (view: ViewName, params: any = {}) => {
    setCurrentView(view);
    setViewParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <RouterContext.Provider value={{ currentView, viewParams, navigateTo }}>
      {children}
    </RouterContext.Provider>
  );
};

export const useRouter = () => {
  const context = useContext(RouterContext);
  if (context === undefined) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return context;
};