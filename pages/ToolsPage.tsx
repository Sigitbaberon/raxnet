import React from 'react';

export const ToolsPage: React.FC = () => {
  return (
    <div className="text-white">
        <h1 className="text-3xl font-bold text-white">Tools</h1>
        <p className="text-gray-400 mt-1">Helpful utilities to manage your connections.</p>
        
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-800/50 border border-gray-700/50 rounded-lg p-6">
                <h2 className="text-xl font-semibold">Speed Test</h2>
                <p className="text-gray-400 mt-2">Check the latency and speed of your servers.</p>
                 <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg">
                    Run Test
                </button>
            </div>
            <div className="bg-gray-800/50 border border-gray-700/50 rounded-lg p-6">
                <h2 className="text-xl font-semibold">QR Code Generator</h2>
                <p className="text-gray-400 mt-2">Generate a QR code from any configuration string.</p>
                 <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg">
                    Generate
                </button>
            </div>
        </div>
    </div>
  );
};
