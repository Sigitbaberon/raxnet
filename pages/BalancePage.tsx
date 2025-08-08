import React from 'react';
import { useOutletContext } from 'react-router-dom';
import type { User } from '../types';

export const BalancePage: React.FC = () => {
    const { user } = useOutletContext<{ user: User }>();

    return (
        <div className="text-white">
            <h1 className="text-3xl font-bold text-white">Saldo & Billing</h1>
            <p className="text-gray-400 mt-1">Manage your balance and view transaction history.</p>

            <div className="mt-8 max-w-2xl">
                <div className="bg-gray-800/50 border border-gray-700/50 rounded-lg p-8">
                     <div className="flex justify-between items-center">
                        <div>
                            <p className="text-gray-400">Current Balance</p>
                            <p className="text-5xl font-bold text-green-400">${user.balance.toFixed(2)}</p>
                        </div>
                        <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg">
                            Top Up
                        </button>
                     </div>
                     <div className="mt-8 border-t border-gray-700 pt-6">
                        <h3 className="text-lg font-semibold">Transaction History</h3>
                        <p className="text-gray-500 mt-2">No transactions yet.</p>
                     </div>
                </div>
            </div>
        </div>
    );
};
