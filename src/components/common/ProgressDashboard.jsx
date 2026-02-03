import { useProgress } from '../../contexts/ProgressContext';
import { Trophy, Target, Flame, Code, Award, TrendingUp } from 'lucide-react';

const ProgressDashboard = () => {
  const { userProgress } = useProgress();

  const stats = [
    {
      label: 'Daily Streak',
      value: userProgress.dailyStreak,
      icon: Flame,
      color: 'text-orange-500',
      bgColor: 'bg-orange-100'
    },
    {
      label: 'Problems Solved',
      value: userProgress.solvedProblems,
      icon: Code,
      color: 'text-blue-500',
      bgColor: 'bg-blue-100'
    },
    {
      label: 'Projects Completed',
      value: userProgress.completedProjects.length,
      icon: Target,
      color: 'text-green-500',
      bgColor: 'bg-green-100'
    },
    {
      label: 'Achievements',
      value: userProgress.achievements.length,
      icon: Award,
      color: 'text-purple-500',
      bgColor: 'bg-purple-100'
    }
  ];

  const phases = [
    'Foundation & Consistency',
    'Data Science & ML Basics',
    'Deep Learning',
    'MLOps & Production'
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="h-6 w-6 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-900">Your Progress</h2>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <div className={`${stat.bgColor} w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2`}>
              <stat.icon className={`h-6 w-6 ${stat.color}`} />
            </div>
            <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Phase Progress */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-4">Phase Progress</h3>
        <div className="space-y-3">
          {phases.map((phase, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                index < userProgress.currentPhase ? 'bg-green-500 text-white' :
                index === userProgress.currentPhase ? 'bg-blue-500 text-white' :
                'bg-gray-200 text-gray-500'
              }`}>
                {index < userProgress.currentPhase ? <Trophy className="h-4 w-4" /> : index + 1}
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-900">{phase}</div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                  <div
                    className={`h-2 rounded-full ${
                      index < userProgress.currentPhase ? 'bg-green-500' :
                      index === userProgress.currentPhase ? 'bg-blue-500' :
                      'bg-gray-200'
                    }`}
                    style={{
                      width: index < userProgress.currentPhase ? '100%' :
                             index === userProgress.currentPhase ? '45%' : '0%'
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Achievements */}
      {userProgress.achievements.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-4">Recent Achievements</h3>
          <div className="space-y-2">
            {userProgress.achievements.slice(-3).map((achievement, index) => (
              <div key={index} className="flex items-center gap-3 bg-yellow-50 rounded-lg p-3">
                <Award className="h-5 w-5 text-yellow-600" />
                <span className="text-sm text-gray-700">{achievement}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Motivational Message */}
      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
        <p className="text-sm text-gray-700 text-center">
          {userProgress.dailyStreak === 0
            ? "Start your coding journey today! 🚀"
            : userProgress.dailyStreak < 7
            ? `Great start! ${7 - userProgress.dailyStreak} more days to a week streak! 🔥`
            : "Amazing consistency! Keep up the excellent work! 🌟"
          }
        </p>
      </div>
    </div>
  );
};

export default ProgressDashboard;