import React from 'react';
import { AppProvider, useApp } from './context/AppContext.tsx';
import SearchBar from './components/SearchBar.tsx';
import CityFilter from './components/CityFilter.tsx';
import UserList from './components/UserList.tsx';
import UserDetail from './components/UserDetail.tsx';

const AppContent: React.FC = () => {
  const { state } = useApp();

  if (state.selectedUserId) {
    return <UserDetail />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12 px-4 shadow-lg">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">User Management Dashboard</h1>
          <p className="text-blue-100">Explore and manage user profiles and their content</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <SearchBar />
          <CityFilter />
        </div>

        <UserList />
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;