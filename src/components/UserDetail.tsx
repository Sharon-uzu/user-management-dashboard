import React from 'react';
import { ArrowLeft, Mail, Phone, MapPin, Globe, Building2 } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import PostCard from './PostCard.tsx';
import LoadingSpinner from './LoadingSpinner.tsx';

const UserDetail: React.FC = () => {
  const { state, selectUser } = useApp();

  const user = state.users.find(u => u.id === state.selectedUserId);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <button
          onClick={() => selectUser(null)}
          className="flex items-center text-blue-600 hover:text-blue-700 mb-6 font-medium transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Users
        </button>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 mb-8">
          <div className="flex flex-col md:flex-row md:items-start md:space-x-6">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-3xl mb-4 md:mb-0">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{user.name}</h1>
              <p className="text-gray-500 text-lg mb-6">@{user.username}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center text-gray-700">
                  <Mail className="w-5 h-5 mr-3 text-blue-500" />
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Phone className="w-5 h-5 mr-3 text-blue-500" />
                  <span>{user.phone}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <MapPin className="w-5 h-5 mr-3 text-blue-500" />
                  <span>{user.address.city}, {user.address.street}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Globe className="w-5 h-5 mr-3 text-blue-500" />
                  <span>{user.website}</span>
                </div>
                <div className="flex items-center text-gray-700 md:col-span-2">
                  <Building2 className="w-5 h-5 mr-3 text-blue-500" />
                  <span>{user.company.name} - {user.company.catchPhrase}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Posts by {user.name}</h2>
          
          {state.postsLoading ? (
            <LoadingSpinner />
          ) : state.posts.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-lg">
              <p className="text-gray-500">No posts found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {state.posts.map(post => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDetail;