import { useState, useEffect } from 'react';
import { collection, query, getDocs, orderBy, updateDoc, doc, deleteDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { 
  FileText, Clock, CheckCircle, AlertTriangle, 
  Eye, Trash2, MessageSquare, Users, CreditCard, Shield 
} from 'lucide-react';
import { format } from 'date-fns';

export default function ManageComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [response, setResponse] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchComplaints();
  }, []);

  async function fetchComplaints() {
    try {
      setLoading(true);
      const complaintsRef = collection(db, 'complaints');
      const q = query(complaintsRef, orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setComplaints(data);
    } catch (error) {
      console.error('Error fetching complaints:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusUpdate(complaintId, newStatus) {
    try {
      setUpdating(true);
      const complaintRef = doc(db, 'complaints', complaintId);
      await updateDoc(complaintRef, {
        status: newStatus,
        updatedAt: new Date().toISOString()
      });

      setComplaints(complaints.map(c => 
        c.id === complaintId ? { ...c, status: newStatus, updatedAt: new Date().toISOString() } : c
      ));

      if (selectedComplaint?.id === complaintId) {
        setSelectedComplaint({ ...selectedComplaint, status: newStatus, updatedAt: new Date().toISOString() });
      }
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Failed to update status');
    } finally {
      setUpdating(false);
    }
  }

  async function handleAddResponse(complaintId) {
    if (!response.trim()) return;

    try {
      setUpdating(true);
      const complaintRef = doc(db, 'complaints', complaintId);
      await updateDoc(complaintRef, {
        facultyResponse: response,
        updatedAt: new Date().toISOString()
      });

      setComplaints(complaints.map(c => 
        c.id === complaintId ? { ...c, facultyResponse: response, updatedAt: new Date().toISOString() } : c
      ));

      if (selectedComplaint?.id === complaintId) {
        setSelectedComplaint({ ...selectedComplaint, facultyResponse: response, updatedAt: new Date().toISOString() });
      }

      setResponse('');
      alert('Response added successfully');
    } catch (error) {
      console.error('Error adding response:', error);
      alert('Failed to add response');
    } finally {
      setUpdating(false);
    }
  }

  async function handleDelete(complaintId) {
    if (!confirm('Are you sure you want to delete this complaint?')) return;

    try {
      await deleteDoc(doc(db, 'complaints', complaintId));
      setComplaints(complaints.filter(c => c.id !== complaintId));
      if (selectedComplaint?.id === complaintId) {
        setSelectedComplaint(null);
      }
    } catch (error) {
      console.error('Error deleting complaint:', error);
      alert('Failed to delete complaint');
    }
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'new':
        return <span className="badge badge-new flex items-center gap-1"><Clock className="w-3 h-3" /> New</span>;
      case 'in_progress':
        return <span className="badge badge-progress flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> In Progress</span>;
      case 'resolved':
        return <span className="badge badge-resolved flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Resolved</span>;
      default:
        return <span className="badge">{status}</span>;
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'cyberbullying':
        return <Users className="w-5 h-5" />;
      case 'online_fraud':
        return <CreditCard className="w-5 h-5" />;
      case 'data_theft':
        return <FileText className="w-5 h-5" />;
      default:
        return <Shield className="w-5 h-5" />;
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'cyberbullying':
        return 'Cyberbullying';
      case 'online_fraud':
        return 'Online Fraud';
      case 'data_theft':
        return 'Data Theft';
      default:
        return type;
    }
  };

  const filteredComplaints = complaints.filter(complaint => {
    if (filter === 'all') return true;
    return complaint.status === filter;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">Manage Complaints</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Review and respond to student complaints
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {[
          { value: 'all', label: 'All', count: complaints.length },
          { value: 'new', label: 'New', count: complaints.filter(c => c.status === 'new').length },
          { value: 'in_progress', label: 'In Progress', count: complaints.filter(c => c.status === 'in_progress').length },
          { value: 'resolved', label: 'Resolved', count: complaints.filter(c => c.status === 'resolved').length },
        ].map((tab) => (
          <button
            key={tab.value}
            onClick={() => setFilter(tab.value)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
              filter === tab.value
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300'
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {filteredComplaints.length === 0 ? (
        <div className="card text-center py-12">
          <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No Complaints Found</h3>
          <p className="text-gray-600 dark:text-gray-400">
            {filter === 'all' 
              ? "There are no complaints at the moment."
              : `There are no ${filter} complaints.`}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Complaints List */}
          <div className="space-y-4">
            {filteredComplaints.map((complaint) => (
              <div
                key={complaint.id}
                onClick={() => setSelectedComplaint(complaint)}
                className={`card cursor-pointer transition-all hover:shadow-lg ${
                  selectedComplaint?.id === complaint.id
                    ? 'ring-2 ring-primary-600'
                    : ''
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary-100 dark:bg-primary-900 rounded-lg">
                      {getTypeIcon(complaint.type)}
                    </div>
                    <div>
                      <h4 className="font-semibold">{getTypeLabel(complaint.type)}</h4>
                      <p className="text-xs text-gray-500 mt-1">
                        {format(new Date(complaint.createdAt), 'MMM dd, yyyy HH:mm')}
                      </p>
                    </div>
                  </div>
                  {getStatusBadge(complaint.status)}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  From: {complaint.showIdentity ? complaint.studentName : `Anonymous (${complaint.anonymousId})`}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                  {complaint.description}
                </p>
              </div>
            ))}
          </div>

          {/* Complaint Details */}
          <div className="lg:sticky lg:top-24 h-fit">
            {selectedComplaint ? (
              <div className="card">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold mb-2">{getTypeLabel(selectedComplaint.type)}</h3>
                    {getStatusBadge(selectedComplaint.status)}
                  </div>
                  <button
                    onClick={() => handleDelete(selectedComplaint.id)}
                    className="text-danger-600 hover:text-danger-700 p-2"
                    title="Delete complaint"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>

                {/* Status Update */}
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Update Status</label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleStatusUpdate(selectedComplaint.id, 'new')}
                      disabled={updating}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                        selectedComplaint.status === 'new'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700'
                      }`}
                    >
                      New
                    </button>
                    <button
                      onClick={() => handleStatusUpdate(selectedComplaint.id, 'in_progress')}
                      disabled={updating}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                        selectedComplaint.status === 'in_progress'
                          ? 'bg-yellow-600 text-white'
                          : 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700'
                      }`}
                    >
                      In Progress
                    </button>
                    <button
                      onClick={() => handleStatusUpdate(selectedComplaint.id, 'resolved')}
                      disabled={updating}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                        selectedComplaint.status === 'resolved'
                          ? 'bg-green-600 text-white'
                          : 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700'
                      }`}
                    >
                      Resolved
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1">Student</h4>
                    <p className="text-sm">
                      {selectedComplaint.showIdentity ? selectedComplaint.studentName : `Anonymous (${selectedComplaint.anonymousId})`}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1">Description</h4>
                    <p className="text-sm">{selectedComplaint.description}</p>
                  </div>

                  {selectedComplaint.evidence && selectedComplaint.evidence.length > 0 && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-500 mb-2">Evidence Files</h4>
                      <div className="space-y-2">
                        {selectedComplaint.evidence.map((file, index) => (
                          <a
                            key={index}
                            href={file.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 p-2 bg-gray-100 dark:bg-gray-700 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                            <span className="text-sm">View Evidence {index + 1}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Add Response */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Add Response</h4>
                    <textarea
                      value={response}
                      onChange={(e) => setResponse(e.target.value)}
                      placeholder="Type your response to the student..."
                      rows={4}
                      className="input-field resize-none mb-2"
                    />
                    <button
                      onClick={() => handleAddResponse(selectedComplaint.id)}
                      disabled={updating || !response.trim()}
                      className="btn-primary w-full"
                    >
                      <MessageSquare className="w-4 h-4 inline mr-2" />
                      {updating ? 'Sending...' : 'Send Response'}
                    </button>
                  </div>

                  {selectedComplaint.facultyResponse && (
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-l-4 border-blue-500">
                      <h4 className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-2">
                        Your Previous Response
                      </h4>
                      <p className="text-sm text-blue-800 dark:text-blue-200">
                        {selectedComplaint.facultyResponse}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="card text-center py-12">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400">
                  Select a complaint to view details and take action
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
