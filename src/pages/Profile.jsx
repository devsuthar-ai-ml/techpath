import UserProfile from '../components/common/UserProfile';
import ProgressDashboard from '../components/common/ProgressDashboard';

const Profile = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Your Learning Profile</h1>
          <p className="mt-2 text-gray-600">
            Track your progress, manage your settings, and stay motivated on your AI/ML journey.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Progress Dashboard */}
          <div className="lg:col-span-1">
            <ProgressDashboard />
          </div>

          {/* User Profile Settings */}
          <div className="lg:col-span-2">
            <UserProfile />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;