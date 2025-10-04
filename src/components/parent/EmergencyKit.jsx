import { Phone, Clock, FileText, Heart, MessageSquare, AlertTriangle } from 'lucide-react';

export default function EmergencyKit() {
  const emergencyContacts = [
    {
      name: 'National Suicide Prevention Lifeline',
      number: '988',
      description: '24/7 crisis support for suicidal thoughts',
      color: 'red'
    },
    {
      name: 'Crisis Text Line',
      number: 'Text HOME to 741741',
      description: 'Free 24/7 crisis support via text',
      color: 'blue'
    },
    {
      name: 'Cyberbullying Research Center',
      number: 'Visit cyberbullying.org',
      description: 'Resources and guidance for cyberbullying',
      color: 'purple'
    },
    {
      name: 'National Center for Missing & Exploited Children',
      number: '1-800-THE-LOST (843-5678)',
      description: 'For child safety emergencies',
      color: 'orange'
    },
    {
      name: 'FBI Internet Crime Complaint Center',
      number: 'Visit ic3.gov',
      description: 'Report online fraud and cybercrimes',
      color: 'green'
    },
    {
      name: 'SAMHSA National Helpline',
      number: '1-800-662-4357',
      description: 'Mental health and substance abuse support',
      color: 'teal'
    }
  ];

  const firstSteps = [
    {
      time: 'Immediately',
      icon: AlertTriangle,
      color: 'red',
      actions: [
        'Ensure your child is physically safe',
        'If threats of violence exist, call 911',
        'Stay calm and reassuring with your child',
        'Do not confront the perpetrator directly'
      ]
    },
    {
      time: 'Within 30 Minutes',
      icon: FileText,
      color: 'yellow',
      actions: [
        'Take screenshots of all evidence',
        'Document dates, times, and details',
        'Save all messages and communications',
        'Do not delete anything yet'
      ]
    },
    {
      time: 'Within 1 Hour',
      icon: MessageSquare,
      color: 'blue',
      actions: [
        'Report to the platform/social media site',
        'Block the perpetrator on all platforms',
        'Contact school officials if applicable',
        'File a report with local police if needed'
      ]
    },
    {
      time: 'Within 24 Hours',
      icon: Heart,
      color: 'green',
      actions: [
        'Schedule appointment with counselor',
        'Contact your child\'s school officially',
        'Review and strengthen online security',
        'Create ongoing support plan'
      ]
    }
  ];

  const documentationChecklist = [
    'Screenshots of all bullying/threatening messages',
    'Dates and times of each incident',
    'Usernames/profiles of perpetrators',
    'Names of any witnesses',
    'Your child\'s emotional and physical responses',
    'Any previous incidents or patterns',
    'Steps you\'ve already taken',
    'Impact on schoolwork, sleep, eating'
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="card bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-8 h-8 text-red-600 flex-shrink-0" />
          <div>
            <h2 className="text-2xl font-bold mb-2 text-red-900 dark:text-red-100">Emergency Response Kit</h2>
            <p className="text-red-800 dark:text-red-200">
              If your child is in immediate danger or experiencing a crisis, use these resources and action steps.
            </p>
          </div>
        </div>
      </div>

      {/* Emergency Contacts */}
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Phone className="w-5 h-5" />
          Emergency Contacts & Helplines
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {emergencyContacts.map((contact, index) => (
            <div key={index} className={`card border-l-4 border-${contact.color}-500`}>
              <h4 className="font-semibold mb-2">{contact.name}</h4>
              <p className={`text-2xl font-bold mb-2 text-${contact.color}-600`}>
                {contact.number}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {contact.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* First 30 Minutes Action Plan */}
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5" />
          First Response Timeline
        </h3>
        <div className="space-y-4">
          {firstSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="card">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg bg-${step.color}-100 dark:bg-${step.color}-900 flex-shrink-0`}>
                    <Icon className={`w-6 h-6 text-${step.color}-600 dark:text-${step.color}-300`} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-3">{step.time}</h4>
                    <ul className="space-y-2">
                      {step.actions.map((action, actionIndex) => (
                        <li key={actionIndex} className="flex items-start gap-2 text-sm">
                          <span className={`text-${step.color}-600 font-bold`}>•</span>
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Documentation Checklist */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5" />
          What to Document
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Proper documentation is crucial for investigations and legal action. Make sure to record:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {documentationChecklist.map((item, index) => (
            <label key={index} className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <input type="checkbox" className="mt-1" />
              <span className="text-sm">{item}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Reporting Platforms */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Platform Reporting Links</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <a
            href="https://www.facebook.com/help/420576171311103/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow"
          >
            <h4 className="font-semibold mb-1">Facebook/Instagram</h4>
            <p className="text-xs text-gray-600 dark:text-gray-400">Report bullying content</p>
          </a>
          <a
            href="https://help.twitter.com/en/safety-and-security/report-abusive-behavior"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow"
          >
            <h4 className="font-semibold mb-1">Twitter/X</h4>
            <p className="text-xs text-gray-600 dark:text-gray-400">Report abusive behavior</p>
          </a>
          <a
            href="https://www.tiktok.com/safety/report-a-problem/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow"
          >
            <h4 className="font-semibold mb-1">TikTok</h4>
            <p className="text-xs text-gray-600 dark:text-gray-400">Report safety concerns</p>
          </a>
          <a
            href="https://support.snapchat.com/en-US/i-need-help"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow"
          >
            <h4 className="font-semibold mb-1">Snapchat</h4>
            <p className="text-xs text-gray-600 dark:text-gray-400">Get help and report</p>
          </a>
          <a
            href="https://www.youtube.com/howyoutubeworks/policies/community-guidelines/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow"
          >
            <h4 className="font-semibold mb-1">YouTube</h4>
            <p className="text-xs text-gray-600 dark:text-gray-400">Report harmful content</p>
          </a>
          <a
            href="https://discord.com/safety/360044103531-reporting-abusive-behavior-to-discord"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow"
          >
            <h4 className="font-semibold mb-1">Discord</h4>
            <p className="text-xs text-gray-600 dark:text-gray-400">Report abuse</p>
          </a>
        </div>
      </div>

      {/* What NOT to Do */}
      <div className="card bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500">
        <h4 className="font-semibold mb-3 text-yellow-900 dark:text-yellow-100">
          ⚠️ Important: What NOT to Do
        </h4>
        <ul className="space-y-2 text-sm text-yellow-800 dark:text-yellow-200">
          <li>• Don't confront the bully or their parents directly (can escalate situation)</li>
          <li>• Don't blame your child or minimize their experience</li>
          <li>• Don't immediately take away their devices (may stop them from seeking help)</li>
          <li>• Don't delete evidence before documenting it</li>
          <li>• Don't share the incident publicly on social media</li>
          <li>• Don't retaliate or encourage your child to retaliate</li>
        </ul>
      </div>

      {/* Long-term Support */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Ongoing Support Resources</h3>
        <div className="space-y-3 text-sm">
          <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <h4 className="font-medium mb-1">Therapy & Counseling</h4>
            <p className="text-gray-700 dark:text-gray-300">
              Look for therapists specializing in adolescent issues and trauma. Many offer 
              teletherapy options for convenience.
            </p>
          </div>
          <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <h4 className="font-medium mb-1">School-Based Support</h4>
            <p className="text-gray-700 dark:text-gray-300">
              Work with school counselors, administrators, and teachers to create a safety plan 
              and monitor the situation.
            </p>
          </div>
          <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
            <h4 className="font-medium mb-1">Support Groups</h4>
            <p className="text-gray-700 dark:text-gray-300">
              Connect with other parents who have experienced similar situations for advice and support.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
