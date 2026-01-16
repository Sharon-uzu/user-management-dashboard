import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AppState, User, Post } from '../types';
import { fetchUsers as fetchUsersAPI, fetchUserPosts as fetchUserPostsAPI } from '../utils/api.ts';

interface AppContextType {
  state: AppState;
  setSearchQuery: (query: string) => void;
  setCityFilter: (city: string) => void;
  selectUser: (id: number | null) => void;
  fetchUserPosts: (userId: number) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>({
    users: [],
    posts: [],
    selectedUserId: null,
    searchQuery: '',
    cityFilter: '',
    loading: true,
    postsLoading: false,
  });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const data = await fetchUsersAPI();
      setState(prev => ({ ...prev, users: data, loading: false }));
    } catch (error) {
      setState(prev => ({ ...prev, loading: false }));
    }
  };

  const fetchUserPosts = async (userId: number) => {
    setState(prev => ({ ...prev, postsLoading: true }));
    try {
      const data = await fetchUserPostsAPI(userId);
      setState(prev => ({ ...prev, posts: data, postsLoading: false }));
    } catch (error) {
      setState(prev => ({ ...prev, postsLoading: false }));
    }
  };

  const setSearchQuery = (query: string) => {
    setState(prev => ({ ...prev, searchQuery: query }));
  };

  const setCityFilter = (city: string) => {
    setState(prev => ({ ...prev, cityFilter: city }));
  };

  const selectUser = (id: number | null) => {
    setState(prev => ({ ...prev, selectedUserId: id, posts: [] }));
    if (id) {
      fetchUserPosts(id);
    }
  };

  return (
    <AppContext.Provider value={{ state, setSearchQuery, setCityFilter, selectUser, fetchUserPosts }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};