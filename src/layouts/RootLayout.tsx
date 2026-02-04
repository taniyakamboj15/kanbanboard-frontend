
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { ErrorBoundary } from '../error-boundary/ErrorBoundary';
import { ThemeToggle } from '../components/ThemeToggle';
import { BoardSwitcher } from '../components/BoardSwitcher';
import { useAppDispatch, useAppSelector } from '../store/store';
import { logout } from '../store/reducers/authSlice';
import { useState } from 'react';


export const RootLayout = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.auth.user);
  const isInitialized = useAppSelector((state) => state.auth.isInitialized);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  // Debug logging
  console.log('🎨 RootLayout Render:', { 
    hasUser: !!user, 
    isInitialized, 
    userName: user?.name,
    shouldShowMenu: isInitialized && !!user 
  });

  const handleLogout = async () => {
    await dispatch(logout());
    navigate('/login');
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-50/50 dark:bg-slate-950 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] transition-colors duration-300">
        <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-white/70 dark:bg-slate-950/70 border-b border-gray-200/50 dark:border-slate-800/50 supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-slate-950/60 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              <div className="flex items-center gap-3">
                <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                  <div className="bg-primary-600 rounded-lg p-2 shadow-lg shadow-primary-500/20">
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
                    </svg>
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight leading-none">Kanban Board</h1>
                  </div>
                </Link>
                
                <div className="h-6 w-px bg-gray-200 dark:bg-slate-700 mx-2" />
                
                <BoardSwitcher />
              </div>

              {/* Actions */}
              <div className="flex items-center gap-4">
               <ThemeToggle />
               
               {/* User Menu - Only show when initialized to prevent flicker */}
               {isInitialized && user && (
                 <div className="relative">
                   <button
                     onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                     className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                   >
                     <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white font-semibold">
                       {user.name.charAt(0).toUpperCase()}
                     </div>
                     <span className="text-sm font-medium text-gray-700 dark:text-gray-300 hidden sm:block">
                       {user.name}
                     </span>
                     <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                     </svg>
                   </button>

                   {/* Dropdown Menu */}
                   {isUserMenuOpen && (
                     <>
                       <div 
                         className="fixed inset-0 z-10" 
                         onClick={() => setIsUserMenuOpen(false)}
                       />
                       <div className="absolute right-0 mt-2 w-56 rounded-lg shadow-lg bg-white dark:bg-slate-800 ring-1 ring-black ring-opacity-5 z-20">
                         <div className="p-3 border-b border-gray-200 dark:border-slate-700">
                           <p className="text-sm font-medium text-gray-900 dark:text-white">{user.name}</p>
                           <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user.email}</p>
                         </div>
                         <div className="py-1">
                           <button
                             onClick={handleLogout}
                             className="w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2"
                           >
                             <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                             </svg>
                             Logout
                           </button>
                         </div>
                       </div>
                     </>
                   )}
                 </div>
               )}
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main>
          <Outlet />
        </main>
      </div>
    </ErrorBoundary>
  );
};
