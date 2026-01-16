import React from 'react';
import { User as UserIcon } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import UserCard from './UserCard.tsx';
import LoadingSpinner from './LoadingSpinner.tsx';

const UserList: React.FC = () => {
  const { state } = useApp();

  const filteredUsers = state.users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(state.searchQuery.toLowerCase());
    const matchesCity = !state.cityFilter || user.address.city === state.cityFilter;
    return matchesSearch && matchesCity;
  });

  if (state.loading) {
    return <LoadingSpinner />;
  }

  if (filteredUsers.length === 0) {
    return (
      <div className="text-center py-20">
        <UserIcon className="w-16 h-16 mx-auto text-gray-300 mb-4" />
        <p className="text-gray-500 text-lg">No users found</p>
        <p className="text-gray-400 text-sm mt-2">Try adjusting your search or filters</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredUsers.map(user => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
};

export default UserList;