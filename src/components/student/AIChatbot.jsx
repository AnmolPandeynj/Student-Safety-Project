import { useState, useRef, useEffect } from 'react';
import { 
  Send, Image as ImageIcon, Loader, AlertCircle, 
  Shield, Sparkles, Upload, X 
} from 'lucide-react';

export default function AIChatbot() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hi! I'm your Cyber Safety Assistant powered by AI. I can help you with:\n\n• Understanding cyberbullying and how to deal with it\n• Recognizing online fraud and scams\n• Protecting your personal data\n• Analyzing screenshots of suspicious messages or content\n\nHow can I help you today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage({
          file,
          preview: reader.result,
          base64: reader.result.split(',')[1] // Get base64 without data URL prefix
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setSelectedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!input.trim() && !selectedImage) return;

    const userMessage = {
      role: 'user',
      content: input.trim(),
      image: selectedImage?.preview,
      timestamp: new Date()
    };

    setMessages([...messages, userMessage]);
    setInput('');
    setLoading(true);
    setError('');

    try {
      // Prepare request body
      const requestBody = {
        text: input.trim() || 'Please analyze this image for cyber safety concerns.',
      };

      if (selectedImage) {
        requestBody.image = selectedImage.base64;
      }

      // Call Gemini API through Vercel function
      const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        throw new Error('Failed to get AI response');
      }

      const data = await response.json();
      
      const assistantMessage = {
        role: 'assistant',
        content: data.response,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
      setSelectedImage(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (err) {
      console.error('Chat error:', err);
      setError('Failed to get response. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    "What is cyberbullying?",
    "How can I protect my data?",
    "What are common online scams?",
    "Someone is threatening me online"
  ];

  const handleQuickPrompt = (prompt) => {
    setInput(prompt);
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="card mb-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-primary-100 dark:bg-primary-900 rounded-full">
            <Sparkles className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold">AI Cyber Safety Assistant</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Powered by Gemini AI • Secure & Private
            </p>
          </div>
        </div>

        {/* Quick Prompts */}
        <div className="flex flex-wrap gap-2">
          {quickPrompts.map((prompt, index) => (
            <button
              key={index}
              onClick={() => handleQuickPrompt(prompt)}
              className="text-sm px-3 py-1.5 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages */}
      <div className="card mb-4 h-[500px] overflow-y-auto">
        <div className="space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-lg p-4 ${
                  message.role === 'user'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700'
                }`}
              >
                {message.role === 'assistant' && (
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="w-4 h-4" />
                    <span className="text-xs font-semibold">AI Assistant</span>
                  </div>
                )}
                
                {message.image && (
                  <img
                    src={message.image}
                    alt="Uploaded"
                    className="rounded-lg mb-2 max-w-full h-auto"
                  />
                )}
                
                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                
                <p className="text-xs opacity-70 mt-2">
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}
          
          {loading && (
            <div className="flex justify-start">
              <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4">
                <div className="flex items-center gap-2">
                  <Loader className="w-4 h-4 animate-spin" />
                  <span className="text-sm">AI is thinking...</span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-4 p-4 bg-danger-50 border border-danger-200 rounded-lg flex items-start gap-2">
          <AlertCircle className="w-5 h-5 text-danger-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-danger-800">{error}</p>
        </div>
      )}

      {/* Image Preview */}
      {selectedImage && (
        <div className="card mb-4">
          <div className="flex items-start gap-3">
            <img
              src={selectedImage.preview}
              alt="Preview"
              className="w-20 h-20 object-cover rounded-lg"
            />
            <div className="flex-1">
              <p className="text-sm font-medium">Image attached</p>
              <p className="text-xs text-gray-500">{selectedImage.file.name}</p>
            </div>
            <button
              onClick={removeImage}
              className="text-danger-600 hover:text-danger-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="card">
        <div className="flex gap-2">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageUpload}
            accept="image/*"
            className="sr-only"
          />
          
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            title="Upload image for OCR analysis"
          >
            <ImageIcon className="w-5 h-5" />
          </button>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about cyber safety, or upload a screenshot..."
            className="input-field flex-1"
            disabled={loading}
          />

          <button
            type="submit"
            disabled={loading || (!input.trim() && !selectedImage)}
            className="btn-primary px-6"
          >
            {loading ? (
              <Loader className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </button>
        </div>

        <p className="text-xs text-gray-500 mt-3">
          💡 Tip: You can upload screenshots of suspicious messages or content for AI analysis
        </p>
      </form>

      {/* Safety Notice */}
      <div className="card mt-4 bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold mb-1 text-yellow-900 dark:text-yellow-100">Important Notice</h4>
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              This AI assistant provides guidance but is not a substitute for professional help. 
              If you're experiencing an emergency or immediate threat, please contact local authorities 
              or speak with a trusted adult.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
