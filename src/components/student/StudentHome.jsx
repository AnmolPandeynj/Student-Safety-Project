import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { collection, query, where, getDocs, orderBy, limit } from 'firebase/firestore';
import { db } from '../../firebase';
import { useAuth } from '../../contexts/AuthContext';
import { 
  FileText, BookOpen, MessageCircle, Shield, 
  AlertTriangle, Clock, CheckCircle, TrendingUp 
} from 'lucide-react';

export default function StudentHome() {
  const { currentUser } = useAuth();
  const [stats, setStats] = useState({
    totalComplaints: 0,
    pendingComplaints: 0,
    resolvedComplaints: 0,
    completedLessons: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, [currentUser]);

  async function fetchDashboardData() {
    try {
      setLoading(true);
      
      // Fetch complaints
      const complaintsRef = collection(db, 'complaints');
      const complaintsQuery = query(
        complaintsRef,
        where('studentId', '==', currentUser.uid),
        orderBy('createdAt', 'desc'),
        limit(5)
      );
      const complaintsSnapshot = await getDocs(complaintsQuery);
      const complaints = complaintsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

      // Calculate stats
      setStats({
        totalComplaints: complaints.length,
        pendingComplaints: complaints.filter(c => c.status === 'new' || c.status === 'in_progress').length,
        resolvedComplaints: complaints.filter(c => c.status === 'resolved').length,
        completedLessons: 0 // TODO: Implement lesson tracking
      });

      setRecentActivity(complaints);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  }

  const quickActions = [
    {
      name: 'File New Complaint',
      description: 'Report a cyberbullying, fraud, or data theft incident',
      icon: FileText,
      color: 'primary',
      href: '/student-dashboard/file-complaint'
    },
    {
      name: 'Learning Hub',
      description: 'Access educational content and quizzes',
      icon: BookOpen,
      color: 'success',
      href: '/student-dashboard/learning'
    },
    {
      name: 'AI Assistant',
      description: 'Get instant help and guidance',
      icon: MessageCircle,
      color: 'primary',
      href: '/student-dashboard/chat'
    },
    {
      name: 'My Complaints',
      description: 'View and manage your submitted complaints',
      icon: Shield,
      color: 'danger',
      href: '/student-dashboard/my-complaints'
    },
  ];

  const statCards = [
    { 
      name: 'Total Complaints', 
      value: stats.totalComplaints, 
      icon: FileText, 
      color: 'blue',
      change: null
    },
    { 
      name: 'Pending', 
      value: stats.pendingComplaints, 
      icon: Clock, 
      color: 'yellow',
      change: null
    },
    { 
      name: 'Resolved', 
      value: stats.resolvedComplaints, 
      icon: CheckCircle, 
      color: 'green',
      change: null
    },
    { 
      name: 'Lessons Completed', 
      value: stats.completedLessons, 
      icon: TrendingUp, 
      color: 'purple',
      change: null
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
            <h2 className="text-2xl font-bold mb-2">Welcome Back!</h2>
            <p className="text-primary-100">
              Your safety is our priority. Feel free to report any incidents anonymously.
            </p>
          </div>
          <Shield className="w-16 h-16 opacity-50" />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="card">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{stat.name}</p>
                  <p className="text-3xl font-bold mt-2">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg bg-${stat.color}-100 dark:bg-${stat.color}-900`}>
                  <Icon className={`w-6 h-6 text-${stat.color}-600 dark:text-${stat.color}-300`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

      {/* Recent Activity */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Recent Complaints</h3>
          <Link to="/student-dashboard/my-complaints" className="text-sm text-primary-600 hover:text-primary-700">
            View All
          </Link>
        </div>
        {recentActivity.length === 0 ? (
          <div className="card text-center py-12">
            <AlertTriangle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h4 className="text-lg font-medium mb-2">No Complaints Yet</h4>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              You haven't filed any complaints yet. If you experience any cyber safety issues, don't hesitate to report them.
            </p>
            <Link to="/student-dashboard/file-complaint" className="btn-primary inline-block">
              File Your First Complaint
            </Link>
          </div>
        ) : (
          <div className="card divide-y divide-gray-200 dark:divide-gray-700">
            {recentActivity.map((complaint) => (
              <div key={complaint.id} className="py-4 first:pt-0 last:pb-0">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-medium">{complaint.type}</h4>
                      {getStatusBadge(complaint.status)}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                      {complaint.description}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      {new Date(complaint.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Safety Tips */}
      <div className="card bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500">
        <div className="flex items-start gap-3">
          <Shield className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-semibold mb-2 text-blue-900 dark:text-blue-100">Safety Tip of the Day</h4>
            <p className="text-sm text-blue-800 dark:text-blue-200">
              Never share your personal information, passwords, or financial details with anyone online, 
              even if they claim to be from a trusted organization. Always verify identities through official channels.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
