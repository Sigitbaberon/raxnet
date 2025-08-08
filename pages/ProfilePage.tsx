import React from 'react';
import { useOutletContext } from 'react-router-dom';
import type { User } from '../types';

export const ProfilePage: React.FC = () => {
  const { user } = useOutletContext<{ user: User }>();

  return (
    <div className="text-white">
        <h1 className="text-3xl font-bold text-white">Your Profile</h1>
        <p className="text-gray-400 mt-1">Update your personal information and security settings.</p>

        <div className="mt-8 max-w-2xl">
            <div className="bg-gray-800/50 border border-gray-700/50 rounded-lg p-8 space-y-6">
                <div>
                    <label className="text-sm text-gray-400">Full Name</label>
                    <p className="text-lg">{user.name}</p>
                </div>
                 <div>
                    <label className="text-sm text-gray-400">Email Address</label>
                    <p className="text-lg">{user.email}</p>
                </div>
                 <div>
                    <label className="text-sm text-gray-400">Account ID</label>
                    <p className="text-lg font-mono text-gray-500">{user.id}</p>
                </div>
                <div className="border-t border-gray-700 pt-6">
                    <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg">
                        Change Password
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
};
