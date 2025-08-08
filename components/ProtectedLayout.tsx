import React, { useState, useEffect, Fragment } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Logo } from './Logo';
import { getCurrentUser, logout } from '../services/authService';
import type { User } from '../types';

const navigationItems = [
  { name: 'Dashboard', href: '/dashboard', icon: (p) => <svg {...p} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" /></svg> },
  { name: 'Saldo', href: '/balance', icon: (p) => <svg {...p} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h6m3-3.75l-3 1.5m3-1.5l-3-1.5m3 1.5l3 1.5m-3-1.5l3-1.5M6.75 12h10.5a2.25 2.25 0 012.25 2.25v2.25a2.25 2.25 0 01-2.25 2.25H6.75a2.25 2.25 0 01-2.25-2.25V14.25a2.25 2.25 0 012.25-2.25z" /></svg> },
  { name: 'Profile', href: '/profile', icon: (p) => <svg {...p} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /></svg> },
  { name: 'Tools', href: '/tools', icon: (p) => <svg {...p} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.664 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.474-4.474c-.048-.58-.023-1.193.14-1.743m-2.14-2.14a4.5 4.5 0 00-4.474-4.474c-.58.048-1.193.023-1.743-.14m2.14 2.14l-2.14-2.14" /></svg> },
];

export const ProtectedLayout: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    getCurrentUser()
      .then(setUser)
      .catch(() => navigate('/'))
      .finally(() => setIsLoading(false));
  }, [navigate]);

  const handleLogout = () => {
    logout().then(() => {
        navigate('/');
    });
  };

  if (isLoading) {
    return <div className="h-full flex items-center justify-center bg-gray-900"><div className="animate-pulse"><Logo /></div></div>;
  }
  
  if (!user) {
    // This case handles if the user somehow gets here without a valid session.
    // It's a fallback, as the useEffect should already have navigated them away.
    return null;
  }
  
  return (
    <>
      <div>
        {/* Mobile sidebar */}
        {sidebarOpen && (
           <div className="relative z-50 lg:hidden" role="dialog" aria-modal="true">
              <div className="fixed inset-0 bg-gray-900/80" onClick={() => setSidebarOpen(false)}></div>
              <div className="fixed inset-0 flex">
                  <div className="relative mr-16 flex w-full max-w-xs flex-1">
                      <div className="absolute left-full top-0 flex w-16 justify-center pt-5">
                          <button type="button" className="-m-2.5 p-2.5" onClick={() => setSidebarOpen(false)}>
                              <span className="sr-only">Close sidebar</span>
                              <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                              </svg>
                          </button>
                      </div>
                      <Sidebar user={user} onLogout={handleLogout} isCollapsed={false} onToggleCollapse={() => {}}/>
                  </div>
              </div>
           </div>
        )}

        {/* Static sidebar for desktop */}
        <div className={`hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:flex-col transition-all duration-300 ease-in-out ${isSidebarCollapsed ? 'lg:w-20' : 'lg:w-72'}`}>
          <Sidebar user={user} onLogout={handleLogout} isCollapsed={isSidebarCollapsed} onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)} />
        </div>

        <div className={`lg:flex lg:flex-col lg:h-full transition-all duration-300 ease-in-out ${isSidebarCollapsed ? 'lg:pl-20' : 'lg:pl-72'}`}>
          {/* Header */}
          <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-800 bg-gray-900/80 backdrop-blur-sm px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
            <button type="button" className="-m-2.5 p-2.5 text-gray-400 lg:hidden" onClick={() => setSidebarOpen(true)}>
              <span className="sr-only">Open sidebar</span>
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </button>
            <div className="flex-1 text-sm font-medium text-white"></div>
            <div className="flex items-center gap-x-4">
                 <div className="h-10 w-10 rounded-full bg-blue-700 flex items-center justify-center">
                    <span className="text-white font-bold">{user.name.charAt(0).toUpperCase()}</span>
                </div>
            </div>
          </div>
          
          {/* Main content */}
          <main className="py-10 flex-1">
            <div className="px-4 sm:px-6 lg:px-8 h-full">
                <Outlet context={{ user }}/>
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

const Sidebar: React.FC<{ user: User | null; onLogout: () => void; isCollapsed: boolean; onToggleCollapse: () => void; }> = ({ user, onLogout, isCollapsed, onToggleCollapse }) => (
    <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-gray-950/95 px-6 pb-4 ring-1 ring-white/10">
      <div className={`flex h-16 shrink-0 items-center ${isCollapsed ? 'justify-center' : ''}`}>
         {isCollapsed ? (
            <img className="h-8 w-auto" src="https://raw.githubusercontent.com/user-attachments/assets/1211504a-5f05-4f36-9b55-6df3b302c0c7" alt="Raxnet Icon" />
         ) : (
            <Logo className="h-10 w-auto"/>
         )}
      </div>
      <nav className="flex flex-1 flex-col">
        <ul role="list" className="flex flex-1 flex-col gap-y-7">
          <li>
            <ul role="list" className="-mx-2 space-y-1">
              {navigationItems.map((item) => (
                <li key={item.name}>
                  <NavLink
                    to={item.href}
                    className={({ isActive }) => `
                      group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold
                      ${isCollapsed ? 'justify-center' : ''}
                      ${isActive ? 'bg-gray-800 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800/50'}
                    `}
                  >
                    {item.icon({ className: "h-6 w-6 shrink-0"})}
                    <span className={`${isCollapsed ? 'sr-only' : ''}`}>{item.name}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </li>
          <li className="mt-auto -mx-2">
             <div className={`px-2 py-3 text-sm font-semibold leading-6 text-gray-300 ${isCollapsed ? 'hidden' : 'flex items-center gap-x-4'}`}>
                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-700 flex items-center justify-center">
                    <span className="text-white font-bold">{user?.name.charAt(0).toUpperCase()}</span>
                </div>
                <div className="flex flex-col">
                    <span className="font-semibold text-white">{user?.name}</span>
                    <span className="text-xs text-gray-400">{user?.email}</span>
                </div>
                 <button onClick={onLogout} title="Logout" className="ml-auto text-gray-400 hover:text-white">
                     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                         <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
                     </svg>
                 </button>
            </div>
            {/* Collapse button for desktop sidebar */}
            <button onClick={onToggleCollapse} className="hidden lg:flex w-full items-center justify-center gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold text-gray-400 hover:text-white hover:bg-gray-800/50">
                {isCollapsed ? 
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg> : 
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
                }
            </button>
          </li>
        </ul>
      </nav>
    </div>
);
