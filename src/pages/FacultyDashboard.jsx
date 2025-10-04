import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  Home, FileText, BookOpen, Users, LogOut, 
  Menu, X, Moon, Sun, MessageSquare 
} from 'lucide-react';
import FacultyHome from '../components/faculty/FacultyHome';
import ManageComplaints from '../components/faculty/ManageComplaints';
import ContentManagement from '../components/faculty/ContentManagement';
import StudentRequests from '../components/faculty/StudentRequests';

export default function FacultyDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const { logout, userProfile } = useAuth();
  const location = useLocation();

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const navigation = [
    { name: 'Home', href: '/faculty-dashboard', icon: Home, end: true },
    { name: 'Manage Complaints', href: '/faculty-dashboard/complaints', icon: FileText },
    { name: 'Student Requests', href: '/faculty-dashboard/requests', icon: MessageSquare },
    { name: 'Content & Quizzes', href: '/faculty-dashboard/content', icon: BookOpen },
  ];

  const isActive = (href, end = false) => {
    if (end) {
      return location.pathname === href;
    }
    return location.pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2">
              <BookOpen className="w-8 h-8 text-primary-600" />
              <span className="font-bold text-lg">Faculty Portal</span>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* User Info */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center">
                <span className="text-primary-700 dark:text-primary-300 font-semibold">
                  {userProfile?.name?.charAt(0) || 'F'}
                </span>
              </div>
              <div>
                <p className="font-medium">{userProfile?.name || 'Faculty'}</p>
                <p className="text-sm text-gray-500">Faculty Member</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href, item.end);
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`sidebar-link ${active ? 'active' : ''}`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700 space-y-2">
            <button
              onClick={toggleDarkMode}
              className="w-full sidebar-link"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
            </button>
            <button
              onClick={logout}
              className="w-full sidebar-link text-danger-600"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <div className="sticky top-0 z-30 flex items-center justify-between h-16 px-6 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden"
          >
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-semibold">
            {navigation.find(item => isActive(item.href, item.end))?.name || 'Dashboard'}
          </h1>
          <div className="w-6 lg:hidden" />
        </div>

        {/* Page content */}
        <main className="p-6">
          <Routes>
            <Route path="/" element={<FacultyHome />} />
            <Route path="/complaints" element={<ManageComplaints />} />
            <Route path="/requests" element={<StudentRequests />} />
            <Route path="/content" element={<ContentManagement />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
