import { useState, useEffect } from 'react';
import { collection, query, getDocs, orderBy } from 'firebase/firestore';
import { db } from '../../firebase';
import { 
  BookOpen, Video, FileText, CheckCircle, Clock, 
  Award, Play, ExternalLink 
} from 'lucide-react';

export default function LearningHub() {
  const [contents, setContents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedContent, setSelectedContent] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchContent();
  }, []);

  async function fetchContent() {
    try {
      setLoading(true);
      const contentRef = collection(db, 'educational_content');
      const q = query(contentRef, orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setContents(data);
    } catch (error) {
      console.error('Error fetching content:', error);
    } finally {
      setLoading(false);
    }
  }

  const categories = [
    { value: 'all', label: 'All Content' },
    { value: 'cyberbullying', label: 'Cyberbullying' },
    { value: 'online_fraud', label: 'Online Fraud' },
    { value: 'data_theft', label: 'Data Protection' },
    { value: 'general', label: 'General Safety' },
  ];

  const filteredContents = contents.filter(content => {
    if (filter === 'all') return true;
    return content.category === filter;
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
        <h2 className="text-2xl font-bold mb-2">Learning Hub</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Learn about cyber safety through articles, videos, and interactive quizzes
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Available Lessons</p>
              <p className="text-3xl font-bold mt-1">{contents.length}</p>
            </div>
            <BookOpen className="w-10 h-10 text-primary-600" />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Completed</p>
              <p className="text-3xl font-bold mt-1">0</p>
            </div>
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Points Earned</p>
              <p className="text-3xl font-bold mt-1">0</p>
            </div>
            <Award className="w-10 h-10 text-yellow-600" />
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category.value}
            onClick={() => setFilter(category.value)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
              filter === category.value
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300'
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Content Grid */}
      {filteredContents.length === 0 ? (
        <div className="card text-center py-12">
          <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No Content Available</h3>
          <p className="text-gray-600 dark:text-gray-400">
            {filter === 'all'
              ? 'Faculty members are working on creating educational content for you.'
              : `No content available in the ${categories.find(c => c.value === filter)?.label} category yet.`}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredContents.map((content) => (
            <div
              key={content.id}
              className="card hover:shadow-lg transition-all cursor-pointer group"
              onClick={() => setSelectedContent(content)}
            >
              {/* Thumbnail */}
              <div className="relative h-48 bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900 dark:to-primary-800 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                {content.videoUrl ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                    <Play className="w-16 h-16 text-white group-hover:scale-110 transition-transform" />
                  </div>
                ) : (
                  <FileText className="w-16 h-16 text-primary-600 dark:text-primary-400" />
                )}
                <span className="absolute top-2 right-2 badge badge-new">
                  {content.category || 'General'}
                </span>
              </div>

              {/* Content Info */}
              <h3 className="font-semibold mb-2 group-hover:text-primary-600 transition-colors">
                {content.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-4">
                {content.description}
              </p>

              {/* Meta Info */}
              <div className="flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>{content.duration || '10'} min</span>
                </div>
                {content.hasQuiz && (
                  <div className="flex items-center gap-1 text-yellow-600">
                    <Award className="w-3 h-3" />
                    <span>Quiz Available</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Content Modal */}
      {selectedContent && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold mb-2">{selectedContent.title}</h2>
                  <span className="badge badge-new">{selectedContent.category || 'General'}</span>
                </div>
                <button
                  onClick={() => setSelectedContent(null)}
                  className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                >
                  ✕
                </button>
              </div>

              {/* Video Player */}
              {selectedContent.videoUrl && (
                <div className="mb-6 aspect-video bg-black rounded-lg overflow-hidden">
                  <video
                    src={selectedContent.videoUrl}
                    controls
                    className="w-full h-full"
                  />
                </div>
              )}

              {/* Content Body */}
              <div className="prose dark:prose-invert max-w-none mb-6">
                <p className="text-gray-600 dark:text-gray-400">{selectedContent.description}</p>
                {selectedContent.content && (
                  <div className="mt-4" dangerouslySetInnerHTML={{ __html: selectedContent.content }} />
                )}
              </div>

              {/* Quiz Button */}
              {selectedContent.hasQuiz && (
                <button className="btn-primary w-full">
                  <Award className="w-5 h-5 inline mr-2" />
                  Take Quiz
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Recommended Resources */}
      <div className="card mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20">
        <h3 className="font-semibold mb-4">External Resources</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a
            href="https://www.cyberbullying.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg hover:shadow-md transition-shadow"
          >
            <ExternalLink className="w-5 h-5 text-primary-600" />
            <div>
              <p className="font-medium text-sm">Cyberbullying Research Center</p>
              <p className="text-xs text-gray-500">Expert resources and information</p>
            </div>
          </a>
          <a
            href="https://www.consumer.ftc.gov/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg hover:shadow-md transition-shadow"
          >
            <ExternalLink className="w-5 h-5 text-primary-600" />
            <div>
              <p className="font-medium text-sm">FTC Consumer Protection</p>
              <p className="text-xs text-gray-500">Fraud prevention guidance</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
