import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import type { User, VpnConfig, VpnProtocol } from '../types';
import * as vpnService from '../services/vpnService';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

// --- Reusable Components (co-located for simplicity) ---

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode; }> = ({ title, value, icon }) => (
  <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700/50 flex items-center gap-x-4">
    <div className="bg-gray-900 p-3 rounded-md">{icon}</div>
    <div>
      <p className="text-sm text-gray-400">{title}</p>
      <p className="text-2xl font-bold text-white">{value}</p>
    </div>
  </div>
);

const AddServerModal: React.FC<{ isOpen: boolean; onClose: () => void; onAdd: (config: Omit<VpnConfig, 'id'>) => Promise<void>; }> = ({ isOpen, onClose, onAdd }) => {
  const [alias, setAlias] = useState('');
  const [protocol, setProtocol] = useState<VpnProtocol>('VMess');
  const [address, setAddress] = useState('');
  const [port, setPort] = useState('');
  const [uuid, setUuid] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
        // Reset form on open
        setAlias('');
        setProtocol('VMess');
        setAddress('');
        setPort('');
        setUuid('');
        setPassword('');
    }
  }, [isOpen])

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const newConfig: Omit<VpnConfig, 'id'> = {
      alias,
      protocol,
      details: {
        address,
        port: Number(port),
        ...(protocol === 'Trojan' ? { password } : { uuid }),
      }
    };
    await onAdd(newConfig);
    setIsLoading(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50" onClick={onClose}>
      <div className="bg-gray-900 border border-gray-700 w-full max-w-lg rounded-xl shadow-2xl p-8" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Add New Server</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-white text-3xl font-light">&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input id="alias" label="Alias" value={alias} onChange={e => setAlias(e.target.value)} required />
          <div>
            <label htmlFor="protocol" className="block text-sm font-medium text-gray-300">Protocol</label>
            <select id="protocol" value={protocol} onChange={e => setProtocol(e.target.value as VpnProtocol)} className="mt-1 block w-full px-4 py-3 rounded-md bg-gray-800 border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>VMess</option>
              <option>VLess</option>
              <option>Trojan</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input id="address" label="Address" value={address} onChange={e => setAddress(e.target.value)} required />
            <Input id="port" label="Port" type="number" value={port} onChange={e => setPort(e.target.value)} required />
          </div>
          {protocol === 'Trojan' ? (
            <Input id="password" label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          ) : (
            <Input id="uuid" label="UUID" value={uuid} onChange={e => setUuid(e.target.value)} required />
          )}
          <div className="flex justify-end gap-4 pt-4">
            <Button type="button" onClick={onClose} className="bg-gray-600 hover:bg-gray-700">Cancel</Button>
            <Button type="submit" isLoading={isLoading}>{isLoading ? 'Adding...' : 'Add Server'}</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

const QRCodeModal: React.FC<{ config: VpnConfig | null, onClose: () => void }> = ({ config, onClose }) => {
    if (!config) return null;

    const qrData = JSON.stringify(config, null, 2); // Simple stringify for QR content
    const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(qrData)}`;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50" onClick={onClose}>
            <div className="bg-gray-900 border border-gray-700 w-full max-w-sm rounded-xl shadow-2xl p-8 text-center" onClick={(e) => e.stopPropagation()}>
                <h2 className="text-xl font-bold text-white mb-2">{config.alias}</h2>
                <p className="text-sm text-gray-400 mb-4">{config.details.address}:{config.details.port}</p>
                <div className="bg-white p-4 rounded-lg inline-block">
                    <img src={qrApiUrl} alt={`QR Code for ${config.alias}`} width="250" height="250" />
                </div>
                <Button onClick={onClose} className="w-full mt-6 bg-gray-600 hover:bg-gray-700">Close</Button>
            </div>
        </div>
    );
}

// --- Main Dashboard Page ---

export const DashboardPage: React.FC = () => {
  const { user } = useOutletContext<{ user: User }>();
  const [configs, setConfigs] = useState<VpnConfig[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [qrConfig, setQrConfig] = useState<VpnConfig | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const fetchConfigs = () => {
    setIsLoading(true);
    vpnService.getConfigs()
      .then(setConfigs)
      .finally(() => setIsLoading(false));
  };
  
  useEffect(() => {
    fetchConfigs();
  }, []);

  const handleAddConfig = async (config: Omit<VpnConfig, 'id'>) => {
    await vpnService.addConfig(config);
    fetchConfigs();
  };
  
  const handleDeleteConfig = async (id: string) => {
    if(window.confirm("Are you sure you want to delete this configuration?")) {
        await vpnService.deleteConfig(id);
        fetchConfigs();
    }
  };

  const handleCopy = (config: VpnConfig) => {
    const configString = JSON.stringify(config.details, null, 2);
    navigator.clipboard.writeText(configString);
    setCopiedId(config.id);
    setTimeout(() => setCopiedId(null), 2000);
  };
  
  const dataUsage = (configs.length * 64.2 + user.balance).toFixed(1);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Welcome, {user.name}!</h1>
        <p className="text-gray-400 mt-1">Here's your secure connection dashboard.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard title="Account Balance" value={`$${user.balance.toFixed(2)}`} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01" /></svg>} />
        <StatCard title="Active Connections" value={configs.length.toString()} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h10a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.757 15.5l-2.829-2.828m0 0a1 1 0 010-1.414l2.829-2.828m-2.829 2.828h11.314" /></svg>} />
        <StatCard title="Data Usage (30d)" value={`${dataUsage} GB`} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" /></svg>} />
      </div>
      
      <div className="bg-gray-800/50 border border-gray-700/50 rounded-lg">
        <div className="p-4 sm:p-6 flex justify-between items-center">
            <div>
                <h2 className="text-xl font-semibold text-white">Your Servers</h2>
                <p className="mt-1 text-sm text-gray-400">Manage all your VPN configurations.</p>
            </div>
            <Button onClick={() => setIsModalOpen(true)}>Add New Server</Button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-700">
            <thead className="bg-gray-900/50">
              <tr>
                <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-white sm:pl-6">Alias</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-white">Protocol</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-white">Address</th>
                <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6 text-right text-sm font-semibold text-white">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {isLoading ? (
                <tr><td colSpan={4} className="text-center p-8 text-gray-400">Loading configurations...</td></tr>
              ) : configs.length === 0 ? (
                <tr>
                    <td colSpan={4} className="text-center p-12">
                        <svg className="mx-auto h-12 w-12 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                            <path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-1.5m-15-13.5H18M15.75 6H18m-4.5 4.5H18" />
                        </svg>
                        <h3 className="mt-2 text-lg font-semibold text-white">No Servers Added</h3>
                        <p className="mt-1 text-sm text-gray-400">Get started by adding your first server configuration.</p>
                        <div className="mt-6">
                            <Button onClick={() => setIsModalOpen(true)} className="w-auto">Add New Server</Button>
                        </div>
                    </td>
                </tr>
              ) : configs.map((config) => (
                <tr key={config.id}>
                  <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-white sm:pl-6">{config.alias}</td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300">
                    <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ${
                        config.protocol === 'VMess' ? 'bg-blue-500/10 text-blue-400 ring-1 ring-inset ring-blue-500/20' :
                        config.protocol === 'VLess' ? 'bg-green-500/10 text-green-400 ring-1 ring-inset ring-green-500/20' :
                        'bg-purple-500/10 text-purple-400 ring-1 ring-inset ring-purple-500/20'
                    }`}>{config.protocol}</span>
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300 font-mono">{config.details.address}:{config.details.port}</td>
                  <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                    <div className="flex justify-end items-center gap-x-2">
                        <button onClick={() => handleCopy(config)} title="Copy Config" className="p-2 text-gray-400 hover:text-blue-400 hover:bg-gray-700 rounded-md transition-colors">
                           {copiedId === config.id ? <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg> : <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>}
                        </button>
                        <button onClick={() => setQrConfig(config)} title="Show QR Code" className="p-2 text-gray-400 hover:text-green-400 hover:bg-gray-700 rounded-md transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v1m6 11h2m-6.5-.5l-1.5-1.5M12 18.5V19M18 12h1m-1-6.5l-1.5 1.5M6 12H5m1-6.5l1.5 1.5M8.5 6.5L7 8M12 5a7 7 0 00-7 7m14 0a7 7 0 00-7-7m-7 7H4m2 0h2m11 0h-1m-1 0h-2m-2 0h-2m5 0h2" /></svg>
                        </button>
                        <button onClick={() => handleDeleteConfig(config.id)} title="Delete Config" className="p-2 text-gray-400 hover:text-red-400 hover:bg-gray-700 rounded-md transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <AddServerModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onAdd={handleAddConfig} />
      <QRCodeModal config={qrConfig} onClose={() => setQrConfig(null)} />
    </div>
  );
};