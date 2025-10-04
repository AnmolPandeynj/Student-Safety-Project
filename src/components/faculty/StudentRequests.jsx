import { useState } from 'react';
import { MessageSquare, Clock, CheckCircle, User } from 'lucide-react';

export default function StudentRequests() {
  const [requests] = useState([]);

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">Student Requests</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Manage anonymous chat requests from students
        </p>
      </div>

      {/* Coming Soon Message */}
      <div className="card text-center py-16">
        <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-xl font-medium mb-2">Real-Time Chat System</h3>
        <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto mb-6">
          This feature will allow students to request anonymous chat sessions with faculty members. 
          You'll be able to accept requests and provide real-time support while maintaining student privacy.
        </p>
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-lg">
          <Clock className="w-4 h-4" />
          <span className="text-sm font-medium">Feature Coming Soon</span>
        </div>
      </div>

      {/* Feature Preview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <div className="card">
          <User className="w-8 h-8 text-primary-600 mb-3" />
          <h4 className="font-semibold mb-2">Anonymous Sessions</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Students can maintain anonymity during chat sessions
          </p>
        </div>
        <div className="card">
          <MessageSquare className="w-8 h-8 text-green-600 mb-3" />
          <h4 className="font-semibold mb-2">Real-Time Messaging</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Instant communication with students who need help
          </p>
        </div>
        <div className="card">
          <CheckCircle className="w-8 h-8 text-blue-600 mb-3" />
          <h4 className="font-semibold mb-2">Session Management</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Handle multiple concurrent support sessions
          </p>
        </div>
      </div>
    </div>
  );
}
