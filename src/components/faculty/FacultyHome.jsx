import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { collection, query, getDocs, where, orderBy, limit } from 'firebase/firestore';
import { db } from '../../firebase';
import { 
  FileText, BookOpen, Users, AlertTriangle, 
  Clock, CheckCircle, TrendingUp, MessageSquare 
} from 'lucide-react';

export default function FacultyHome() {
  const [stats, setStats] = useState({
    totalComplaints: 0,
    pendingComplaints: 0,
    resolvedComplaints: 0,
    totalContent: 0,
    activeRequests: 0
  });
  const [recentComplaints, setRecentComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  async function fetchDashboardData() {
    try {
      setLoading(true);
      
      // Fetch all complaints
      const complaintsRef = collection(db, 'complaints');
      const complaintsQuery = query(
        complaintsRef,
        orderBy('createdAt', 'desc'),
        limit(5)
      );
      const complaintsSnapshot = await getDocs(complaintsQuery);
      const complaints = complaintsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

      // Fetch content count
      const contentSnapshot = await getDocs(collection(db, 'educational_content'));

      setStats({
        totalComplaints: complaints.length,
        pendingComplaints: complaints.filter(c => c.status === 'new' || c.status === 'in_progress').length,
        resolvedComplaints: complaints.filter(c => c.status === 'resolved').length,
        totalContent: contentSnapshot.size,
        activeRequests: 0
      });

      setRecentComplaints(complaints);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  }

  const statCards = [
    { 
      name: 'Total Complaints', 
      value: stats.totalComplaints, 
      icon: FileText, 
      color: 'blue',
      href: '/faculty-dashboard/complaints'
    },
    { 
      name: 'Pending Review', 
      value: stats.pendingComplaints, 
      icon: Clock, 
      color: 'yellow',
      href: '/faculty-dashboard/complaints'
    },
    { 
      name: 'Resolved', 
      value: stats.resolvedComplaints, 
      icon: CheckCircle, 
      color: 'green',
      href: '/faculty-dashboard/complaints'
    },
    { 
      name: 'Content Created', 
      value: stats.totalContent, 
      icon: BookOpen, 
      color: 'purple',
      href: '/faculty-dashboard/content'
    },
  ];

  const quickActions = [
    {
      name: 'Review Complaints',
      description: 'View and manage student complaints',
      icon: FileText,
      color: 'primary',
      href: '/faculty-dashboard/complaints'
    },
    {
      name: 'Student Requests',
      description: 'Respond to student help requests',
      icon: MessageSquare,
      color: 'success',
      href: '/faculty-dashboard/requests'
    },
    {
      name: 'Create Content',
      description: 'Add educational content and quizzes',
      icon: BookOpen,
      color: 'primary',
      href: '/faculty-dashboard/content'
    },
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case 'new':
        return <span className="badge badge-new">New</span>;
      case 'in_progress':
        return <span className="badge badge-progress">In Progress</span>;
      case 'resolved':
        return <span className="badge badge-resolved">Resolved</span>;
      default:
        return <span className="badge">{status}</span>;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Section */}
      <div className="card bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">Welcome, Faculty Member!</h2>
            <p className="text-primary-100">
              Manage student complaints, create educational content, and help students stay safe online.
            </p>
          </div>
          <BookOpen className="w-16 h-16 opacity-50" />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link key={stat.name} to={stat.href} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{stat.name}</p>
                  <p className="text-3xl font-bold mt-2">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg bg-${stat.color}-100 dark:bg-${stat.color}-900`}>
                  <Icon className={`w-6 h-6 text-${stat.color}-600 dark:text-${stat.color}-300`} />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.name}
                to={action.href}
                className="card hover:shadow-lg transition-shadow duration-200 group"
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg bg-${action.color}-100 dark:bg-${action.color}-900 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-6 h-6 text-${action.color}-600 dark:text-${action.color}-300`} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1">{action.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{action.description}</p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Complaints */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Recent Complaints</h3>
          <Link to="/faculty-dashboard/complaints" className="text-sm text-primary-600 hover:text-primary-700">
            View All
          </Link>
        </div>
        {recentComplaints.length === 0 ? (
          <div className="card text-center py-12">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h4 className="text-lg font-medium mb-2">No Complaints Yet</h4>
            <p className="text-gray-600 dark:text-gray-400">
              There are no student complaints at the moment.
            </p>
          </div>
        ) : (
          <div className="card divide-y divide-gray-200 dark:divide-gray-700">
            {recentComplaints.map((complaint) => (
              <div key={complaint.id} className="py-4 first:pt-0 last:pb-0">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-medium">{complaint.type}</h4>
                      {getStatusBadge(complaint.status)}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      From: {complaint.showIdentity ? complaint.studentName : `Anonymous (${complaint.anonymousId})`}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                      {complaint.description}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      {new Date(complaint.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Tips for Faculty */}
      <div className="card bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-semibold mb-2 text-blue-900 dark:text-blue-100">Best Practices</h4>
            <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
              <li>• Respond to complaints within 24 hours</li>
              <li>• Maintain student anonymity when requested</li>
              <li>• Document all actions taken on each case</li>
              <li>• Update educational content regularly</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
