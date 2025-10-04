import { Shield, Eye, Lock, Heart, AlertTriangle, CheckCircle } from 'lucide-react';

export default function ParentGuidelines() {
  const guidelines = [
    {
      title: 'Recognizing Cyberbullying',
      icon: Eye,
      color: 'blue',
      content: [
        'Sudden changes in device usage patterns',
        'Emotional responses after using devices',
        'Withdrawal from friends and family',
        'Reluctance to discuss online activities',
        'Changes in eating or sleeping habits',
        'Declining grades or loss of interest in school'
      ]
    },
    {
      title: 'Preventing Online Fraud',
      icon: Lock,
      color: 'yellow',
      content: [
        'Teach critical thinking about online information',
        'Never share personal or financial information online',
        'Be skeptical of "too good to be true" offers',
        'Use strong, unique passwords for each account',
        'Enable two-factor authentication everywhere possible',
        'Regularly review account statements and activities'
      ]
    },
    {
      title: 'Protecting Personal Data',
      icon: Shield,
      color: 'green',
      content: [
        'Limit what information is shared publicly',
        'Review privacy settings on all social media',
        'Avoid posting location information in real-time',
        'Be cautious about sharing photos with metadata',
        'Teach about permanent digital footprints',
        'Use privacy-focused browsers and search engines'
      ]
    },
    {
      title: 'Supporting Your Child',
      icon: Heart,
      color: 'pink',
      content: [
        'Create a safe, judgment-free space for discussion',
        'Listen actively without immediate consequences',
        'Document incidents with screenshots and dates',
        'Work together on solutions and next steps',
        'Involve school officials when appropriate',
        'Consider professional counseling if needed'
      ]
    }
  ];

  const communicationTips = [
    {
      title: 'Start Conversations Early',
      description: 'Begin discussing online safety before issues arise, not as punishment.'
    },
    {
      title: 'Be Curious, Not Accusatory',
      description: 'Ask open-ended questions about their online experiences and friendships.'
    },
    {
      title: 'Share Your Own Experiences',
      description: 'Talk about your challenges with technology and online interactions.'
    },
    {
      title: 'Set Clear Expectations',
      description: 'Establish family rules about device usage, privacy, and appropriate behavior.'
    },
    {
      title: 'Model Good Behavior',
      description: 'Demonstrate healthy technology habits and respectful online communication.'
    },
    {
      title: 'Stay Educated',
      description: 'Keep up with new platforms, apps, and trends your child is using.'
    }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="card">
        <h2 className="text-2xl font-bold mb-2">Parental Guidelines</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Comprehensive guidance on protecting your child from cyber threats and supporting them through challenges.
        </p>
      </div>

      {/* Main Guidelines Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {guidelines.map((guideline) => {
          const Icon = guideline.icon;
          return (
            <div key={guideline.title} className="card">
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-3 rounded-lg bg-${guideline.color}-100 dark:bg-${guideline.color}-900`}>
                  <Icon className={`w-6 h-6 text-${guideline.color}-600 dark:text-${guideline.color}-300`} />
                </div>
                <h3 className="text-lg font-semibold">{guideline.title}</h3>
              </div>
              <ul className="space-y-2">
                {guideline.content.map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Communication Tips */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Effective Communication Strategies</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {communicationTips.map((tip, index) => (
            <div key={index} className="card">
              <h4 className="font-semibold mb-2">{tip.title}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">{tip.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Age-Appropriate Guidelines */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Age-Appropriate Guidelines</h3>
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <h4 className="font-semibold mb-2">Ages 6-9 (Elementary)</h4>
            <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
              <li>• Use devices only in common areas with supervision</li>
              <li>• Teach them never to share personal information</li>
              <li>• Use kid-friendly browsers and parental controls</li>
              <li>• Limit screen time to 1-2 hours per day</li>
            </ul>
          </div>

          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <h4 className="font-semibold mb-2">Ages 10-12 (Middle School)</h4>
            <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
              <li>• Discuss social media risks before allowing accounts</li>
              <li>• Teach critical thinking about online content</li>
              <li>• Create a family media agreement together</li>
              <li>• Know their passwords and check devices weekly</li>
            </ul>
          </div>

          <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
            <h4 className="font-semibold mb-2">Ages 13+ (High School)</h4>
            <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
              <li>• Balance privacy with safety through open dialogue</li>
              <li>• Discuss digital reputation and future impact</li>
              <li>• Teach them to identify and report inappropriate content</li>
              <li>• Encourage them to be upstanders against cyberbullying</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Warning Signs */}
      <div className="card bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-semibold mb-2 text-yellow-900 dark:text-yellow-100">
              When to Seek Professional Help
            </h4>
            <p className="text-sm text-yellow-800 dark:text-yellow-200 mb-3">
              Contact a mental health professional if your child shows:
            </p>
            <ul className="text-sm text-yellow-800 dark:text-yellow-200 space-y-1">
              <li>• Signs of depression, anxiety, or self-harm</li>
              <li>• Significant changes in behavior or personality</li>
              <li>• Talk of suicide or harming others</li>
              <li>• Severe withdrawal from family and friends</li>
              <li>• Dramatic drop in academic performance</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Recommended Resources</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a
            href="https://www.commonsensemedia.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow"
          >
            <h4 className="font-semibold mb-1">Common Sense Media</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Age-based reviews and guidance for apps, games, and media
            </p>
          </a>
          <a
            href="https://www.stopbullying.gov/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow"
          >
            <h4 className="font-semibold mb-1">StopBullying.gov</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Federal resources on bullying prevention and intervention
            </p>
          </a>
          <a
            href="https://www.netsmartz.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow"
          >
            <h4 className="font-semibold mb-1">NetSmartz</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Interactive resources for teaching kids about online safety
            </p>
          </a>
          <a
            href="https://www.connectsafely.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow"
          >
            <h4 className="font-semibold mb-1">ConnectSafely</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Parents' guides to today's technology and social media platforms
            </p>
          </a>
        </div>
      </div>
    </div>
  );
}
