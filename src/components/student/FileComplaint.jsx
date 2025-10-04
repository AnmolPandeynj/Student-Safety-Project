import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { useAuth } from '../../contexts/AuthContext';
import { 
  AlertCircle, Upload, X, FileText, Users, CreditCard, 
  Eye, EyeOff, CheckCircle 
} from 'lucide-react';

export default function FileComplaint() {
  const { currentUser, userProfile } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    type: 'cyberbullying',
    description: '',
    notifyParents: false,
    showIdentity: false,
    files: []
  });

  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [uploading, setUploading] = useState(false);

  const complaintTypes = [
    { 
      value: 'cyberbullying', 
      label: 'Cyberbullying', 
      icon: Users,
      description: 'Online harassment, threats, or bullying behavior'
    },
    { 
      value: 'online_fraud', 
      label: 'Online Fraud', 
      icon: CreditCard,
      description: 'Scams, phishing, or fraudulent activities'
    },
    { 
      value: 'data_theft', 
      label: 'Data Theft', 
      icon: FileText,
      description: 'Unauthorized access or theft of personal data'
    },
  ];

  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files);
    
    if (files.length === 0) return;

    setUploading(true);
    setError('');

    try {
      // Get Cloudinary signature from API
      const response = await fetch('/api/cloudinary-sign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ folder: 'cyber-safety-evidence' })
      });

      if (!response.ok) {
        throw new Error('Failed to get upload signature');
      }

      const { timestamp, signature, api_key, cloud_name, folder } = await response.json();

      // Upload each file to Cloudinary
      const uploadPromises = files.map(async (file) => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('timestamp', timestamp);
        formData.append('signature', signature);
        formData.append('api_key', api_key);
        formData.append('folder', folder);

        const uploadResponse = await fetch(
          `https://api.cloudinary.com/v1_1/${cloud_name}/upload`,
          {
            method: 'POST',
            body: formData
          }
        );

        if (!uploadResponse.ok) {
          throw new Error('Failed to upload file');
        }

        return uploadResponse.json();
      });

      const results = await Promise.all(uploadPromises);
      const fileUrls = results.map(r => ({ url: r.secure_url, type: r.resource_type }));
      
      setUploadedFiles([...uploadedFiles, ...fileUrls]);
      setFormData({ ...formData, files: [...formData.files, ...fileUrls] });
    } catch (err) {
      console.error('Upload error:', err);
      setError('Failed to upload files. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const removeFile = (index) => {
    const newFiles = uploadedFiles.filter((_, i) => i !== index);
    setUploadedFiles(newFiles);
    setFormData({ ...formData, files: newFiles });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.description.trim()) {
      setError('Please provide a description of the incident');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const complaintData = {
        studentId: currentUser.uid,
        studentName: formData.showIdentity ? userProfile.name : 'Anonymous',
        anonymousId: userProfile.anonymousId,
        type: formData.type,
        description: formData.description,
        evidence: formData.files,
        notifyParents: formData.notifyParents,
        showIdentity: formData.showIdentity,
        status: 'new',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      await addDoc(collection(db, 'complaints'), complaintData);

      setSuccess(true);
      
      // Redirect after 2 seconds
      setTimeout(() => {
        navigate('/student-dashboard/my-complaints');
      }, 2000);

    } catch (err) {
      console.error('Error submitting complaint:', err);
      setError('Failed to submit complaint. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="card text-center py-12">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Complaint Submitted Successfully</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Your complaint has been received and will be reviewed by our faculty team.
            You will be notified of any updates.
          </p>
          <p className="text-sm text-gray-500">
            Redirecting to My Complaints...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      <div className="card">
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-2">File a Complaint</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Report any incidents of cyberbullying, online fraud, or data theft. 
            Your identity can remain anonymous.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-danger-50 border border-danger-200 rounded-lg flex items-start gap-2">
            <AlertCircle className="w-5 h-5 text-danger-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-danger-800">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Complaint Type */}
          <div>
            <label className="block text-sm font-medium mb-3">
              Type of Incident *
            </label>
            <div className="grid grid-cols-1 gap-3">
              {complaintTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <label
                    key={type.value}
                    className={`flex items-start p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      formData.type === type.value
                        ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20'
                        : 'border-gray-200 hover:border-gray-300 dark:border-gray-700'
                    }`}
                  >
                    <input
                      type="radio"
                      name="type"
                      value={type.value}
                      checked={formData.type === type.value}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="sr-only"
                    />
                    <Icon className="w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="font-medium">{type.label}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {type.description}
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium mb-2">
              Describe the Incident *
            </label>
            <textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
              rows={6}
              className="input-field resize-none"
              placeholder="Please provide detailed information about what happened, when it occurred, and any other relevant details..."
            />
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Evidence (Screenshots, Videos, etc.)
            </label>
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Upload screenshots, videos, or other evidence
              </p>
              <label className="btn-secondary cursor-pointer inline-block">
                <input
                  type="file"
                  multiple
                  accept="image/*,video/*"
                  onChange={handleFileUpload}
                  disabled={uploading}
                  className="sr-only"
                />
                {uploading ? 'Uploading...' : 'Choose Files'}
              </label>
            </div>

            {/* Uploaded Files */}
            {uploadedFiles.length > 0 && (
              <div className="mt-4 space-y-2">
                {uploadedFiles.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                    <span className="text-sm truncate flex-1">File {index + 1}</span>
                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      className="text-danger-600 hover:text-danger-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Privacy Options */}
          <div className="space-y-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <h4 className="font-medium flex items-center gap-2">
              <Eye className="w-5 h-5" />
              Privacy Options
            </h4>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.showIdentity}
                onChange={(e) => setFormData({ ...formData, showIdentity: e.target.checked })}
                className="mt-1"
              />
              <div>
                <div className="font-medium text-sm">Reveal Identity to Faculty</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  Allow faculty to see your real name instead of your anonymous ID
                </div>
              </div>
            </label>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.notifyParents}
                onChange={(e) => setFormData({ ...formData, notifyParents: e.target.checked })}
                className="mt-1"
              />
              <div>
                <div className="font-medium text-sm">Notify Parents</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  Send a notification to your parents about this complaint
                </div>
              </div>
            </label>
          </div>

          {/* Submit Button */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => navigate('/student-dashboard')}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex-1"
            >
              {loading ? 'Submitting...' : 'Submit Complaint'}
            </button>
          </div>
        </form>
      </div>

      {/* Information Box */}
      <div className="card mt-6 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500">
        <h4 className="font-semibold mb-2 text-blue-900 dark:text-blue-100">Your Safety Matters</h4>
        <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
          <li>• All complaints are reviewed within 24 hours</li>
          <li>• Your identity is protected unless you choose to reveal it</li>
          <li>• Evidence files are encrypted and stored securely</li>
          <li>• You can retract or delete your complaint anytime</li>
        </ul>
      </div>
    </div>
  );
}
