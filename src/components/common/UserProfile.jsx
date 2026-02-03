import { useState } from 'react';
import { useProgress } from '../../contexts/ProgressContext';
import { User, Settings, Bell, Shield, LogOut } from 'lucide-react';

const UserProfile = () => {
  const { userProgress, updateUserSettings } = useProgress();
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy', icon: Shield }
  ];

  const handleSettingChange = (setting, value) => {
    updateUserSettings({ [setting]: value });
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center gap-2 mb-6">
        <User className="h-6 w-6 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-900">User Profile</h2>
      </div>

      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 border-b-2 font-medium text-sm ${
              activeTab === tab.id
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="min-h-[400px]">
        {activeTab === 'profile' && (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">TechPath Learner</h3>
              <p className="text-gray-600">AI/ML Engineering Student</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">{userProgress.dailyStreak}</div>
                <div className="text-sm text-gray-600">Day Streak</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-green-600">{userProgress.completedProjects.length}</div>
                <div className="text-sm text-gray-600">Projects Done</div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-gray-900">Learning Goals</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={userProgress.settings?.goals?.faang || false}
                    onChange={(e) => handleSettingChange('goals', { ...userProgress.settings?.goals, faang: e.target.checked })}
                    className="rounded"
                  />
                  <span className="text-sm">Get FAANG job</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={userProgress.settings?.goals?.startup || false}
                    onChange={(e) => handleSettingChange('goals', { ...userProgress.settings?.goals, startup: e.target.checked })}
                    className="rounded"
                  />
                  <span className="text-sm">Build AI startup</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={userProgress.settings?.goals?.research || false}
                    onChange={(e) => handleSettingChange('goals', { ...userProgress.settings?.goals, research: e.target.checked })}
                    className="rounded"
                  />
                  <span className="text-sm">AI research</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-4">Learning Preferences</h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Daily reminder notifications</span>
                  <input
                    type="checkbox"
                    checked={userProgress.settings?.notifications?.daily || true}
                    onChange={(e) => handleSettingChange('notifications', { ...userProgress.settings?.notifications, daily: e.target.checked })}
                    className="rounded"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Weekly progress reports</span>
                  <input
                    type="checkbox"
                    checked={userProgress.settings?.notifications?.weekly || true}
                    onChange={(e) => handleSettingChange('notifications', { ...userProgress.settings?.notifications, weekly: e.target.checked })}
                    className="rounded"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Dark mode</span>
                  <input
                    type="checkbox"
                    checked={userProgress.settings?.theme?.dark || false}
                    onChange={(e) => handleSettingChange('theme', { ...userProgress.settings?.theme, dark: e.target.checked })}
                    className="rounded"
                  />
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-gray-900 mb-4">Study Schedule</h4>
              <div className="space-y-2">
                <select
                  value={userProgress.settings?.schedule?.hours || '2'}
                  onChange={(e) => handleSettingChange('schedule', { ...userProgress.settings?.schedule, hours: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                >
                  <option value="1">1 hour daily</option>
                  <option value="2">2 hours daily</option>
                  <option value="3">3 hours daily</option>
                  <option value="4">4+ hours daily</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="space-y-4">
            <div className="text-center py-8">
              <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No new notifications</p>
              <p className="text-sm text-gray-500 mt-2">We'll notify you about your progress and new challenges!</p>
            </div>
          </div>
        )}

        {activeTab === 'privacy' && (
          <div className="space-y-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-4">Data & Privacy</h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Share anonymous usage data</span>
                  <input
                    type="checkbox"
                    checked={userProgress.settings?.privacy?.analytics || false}
                    onChange={(e) => handleSettingChange('privacy', { ...userProgress.settings?.privacy, analytics: e.target.checked })}
                    className="rounded"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Allow personalized recommendations</span>
                  <input
                    type="checkbox"
                    checked={userProgress.settings?.privacy?.personalization || true}
                    onChange={(e) => handleSettingChange('privacy', { ...userProgress.settings?.privacy, personalization: e.target.checked })}
                    className="rounded"
                  />
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <button className="flex items-center gap-2 text-red-600 hover:text-red-700">
                <LogOut className="h-4 w-4" />
                <span className="text-sm">Reset all progress data</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserProfile;