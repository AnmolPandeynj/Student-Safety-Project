import { Link } from 'react-router-dom';
import { BookOpen, AlertTriangle, MessageCircle, Shield, Phone, Heart } from 'lucide-react';

export default function ParentHome() {
  const quickActions = [
    {
      name: 'Safety Guidelines',
      description: 'Learn how to protect your child online',
      icon: BookOpen,
      color: 'primary',
      href: '/parent-dashboard/guidelines'
    },
    {
      name: 'Emergency Kit',
      description: 'First response actions and support resources',
      icon: AlertTriangle,
      color: 'danger',
      href: '/parent-dashboard/emergency'
    },
    {
      name: 'AI Assistant',
      description: 'Get instant guidance and support',
      icon: MessageCircle,
      color: 'success',
      href: '/parent-dashboard/chat'
    },
  ];

  const resources = [
    {
      title: 'Recognizing Cyberbullying Signs',
      description: 'Learn the warning signs that your child may be experiencing cyberbullying',
      icon: Shield,
      color: 'blue'
    },
    {
      title: 'Online Fraud Prevention',
      description: 'Protect your family from scams, phishing, and identity theft',
      icon: AlertTriangle,
      color: 'yellow'
    },
    {
      title: 'Digital Wellbeing',
      description: 'Balance screen time and promote healthy online habits',
      icon: Heart,
      color: 'pink'
    },
    {
      title: 'Emergency Contacts',
      description: 'Verified helplines and support organizations',
      icon: Phone,
      color: 'green'
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Section */}
      <div className="card bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">Welcome, Parent/Guardian!</h2>
            <p className="text-primary-100">
              Access resources and guidance to help keep your child safe online. 
              Learn about cyber threats and how to respond effectively.
            </p>
          </div>
          <Shield className="w-16 h-16 opacity-50" />
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Quick Access</h3>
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

      {/* Key Topics */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Essential Topics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {resources.map((resource) => {
            const Icon = resource.icon;
            return (
              <div key={resource.title} className="card">
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg bg-${resource.color}-100 dark:bg-${resource.color}-900`}>
                    <Icon className={`w-5 h-5 text-${resource.color}-600 dark:text-${resource.color}-300`} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1">{resource.title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{resource.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Statistics & Tips */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Did You Know */}
        <div className="card bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500">
          <h4 className="font-semibold mb-3 text-blue-900 dark:text-blue-100">Did You Know?</h4>
          <ul className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
            <li>• 37% of young people have been cyberbullied online</li>
            <li>• 95% of teens use social media, with 45% online almost constantly</li>
            <li>• Cyberbullying victims are 2x more likely to attempt self-harm</li>
            <li>• Only 1 in 10 teens tells a parent about online abuse</li>
          </ul>
        </div>

        {/* Quick Tips */}
        <div className="card bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500">
          <h4 className="font-semibold mb-3 text-green-900 dark:text-green-100">Quick Safety Tips</h4>
          <ul className="space-y-2 text-sm text-green-800 dark:text-green-200">
            <li>✓ Keep communication open and judgment-free</li>
            <li>✓ Know your child's online accounts and passwords</li>
            <li>✓ Set clear rules about screen time and apps</li>
            <li>✓ Use parental controls and monitoring tools</li>
          </ul>
        </div>
      </div>

      {/* Emergency Banner */}
      <div className="card bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-semibold mb-2 text-red-900 dark:text-red-100">If Your Child Is in Immediate Danger</h4>
            <p className="text-sm text-red-800 dark:text-red-200 mb-3">
              If your child is experiencing threats of violence, self-harm, or is in immediate danger:
            </p>
            <ul className="text-sm text-red-800 dark:text-red-200 space-y-1 mb-4">
              <li>• Call 911 or local emergency services immediately</li>
              <li>• Contact the National Suicide Prevention Lifeline: 988</li>
              <li>• Visit the emergency room if needed</li>
            </ul>
            <Link to="/parent-dashboard/emergency" className="btn-danger text-sm">
              View Full Emergency Kit
            </Link>
          </div>
        </div>
      </div>

      {/* Platform Information */}
      <div className="card">
        <h3 className="font-semibold mb-3">About This Platform</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          This Cyber Safety Platform provides a secure environment for students to report incidents of 
          cyberbullying, online fraud, and data theft. Students can file complaints anonymously, access 
          educational resources, and get AI-powered guidance. Faculty members review complaints and provide 
          support while maintaining student privacy.
        </p>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-primary-600">100%</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Secure</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-primary-600">24/7</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Available</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-primary-600">Anonymous</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Reporting</p>
          </div>
        </div>
      </div>
    </div>
  );
}
