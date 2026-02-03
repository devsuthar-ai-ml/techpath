import { useState, useEffect } from 'react';
import { Play, CheckCircle, Clock, Flame, Target, Award } from 'lucide-react';
import { useProgress } from '../../contexts/ProgressContext';

const DailyChallenge = () => {
  const { userProgress, updateStreak } = useProgress();

  const dailyChallenges = [
    {
      id: 1,
      title: 'Implement Binary Search',
      description: 'Write a function that performs binary search on a sorted array',
      difficulty: 'Easy',
      timeLimit: 30,
      points: 10,
      category: 'Algorithms'
    },
    {
      id: 2,
      title: 'Data Cleaning Pipeline',
      description: 'Create a script to clean and preprocess a dataset with missing values',
      difficulty: 'Medium',
      timeLimit: 45,
      points: 15,
      category: 'Data Science'
    },
    {
      id: 3,
      title: 'Simple Neural Network',
      description: 'Build a basic neural network for classification using NumPy',
      difficulty: 'Hard',
      timeLimit: 60,
      points: 25,
      category: 'Deep Learning'
    },
    {
      id: 4,
      title: 'Model Deployment',
      description: 'Deploy a trained ML model as a REST API using Flask',
      difficulty: 'Medium',
      timeLimit: 50,
      points: 20,
      category: 'MLOps'
    },
    {
      id: 5,
      title: 'API Development',
      description: 'Create a REST API endpoint for a simple ML model prediction',
      difficulty: 'Medium',
      timeLimit: 50,
      points: 20,
      category: 'MLOps'
    }
  ];

  // Calculate today's challenge
  const getTodaysChallenge = () => {
    const today = new Date();
    const challengeIndex = today.getDate() % dailyChallenges.length;
    return dailyChallenges[challengeIndex];
  };

  const [currentChallenge] = useState(getTodaysChallenge);
  const [timeLeft, setTimeLeft] = useState(() => {
    const now = new Date();
    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);
    return Math.floor((midnight - now) / 1000);
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  };

  const handleStartChallenge = () => {
    updateStreak();
    // In a real app, this would open a coding environment
    alert('Challenge started! Good luck! 🚀');
  };

  if (!currentChallenge) return null;

  return (
    <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl p-6 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 rounded-full p-2">
            <Target className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">Daily Challenge</h3>
            <p className="text-sm opacity-90">Complete for bonus XP</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold">{formatTime(timeLeft)}</div>
          <div className="text-xs opacity-90">Time Left</div>
        </div>
      </div>

      <div className="bg-white/10 rounded-lg p-4 mb-4">
        <h4 className="font-semibold mb-2">{currentChallenge.title}</h4>
        <p className="text-sm opacity-90 mb-3">{currentChallenge.description}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-xs">
            <span className={`px-2 py-1 rounded ${
              currentChallenge.difficulty === 'Easy' ? 'bg-green-500/20 text-green-100' :
              currentChallenge.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-100' :
              'bg-red-500/20 text-red-100'
            }`}>
              {currentChallenge.difficulty}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {currentChallenge.timeLimit}min
            </span>
            <span className="flex items-center gap-1">
              <Award className="h-3 w-3" />
              {currentChallenge.points} XP
            </span>
          </div>
          <button
            onClick={handleStartChallenge}
            className="bg-white text-orange-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors flex items-center gap-2"
          >
            <Play className="h-4 w-4" />
            Start Challenge
          </button>
        </div>
      </div>

      {/* Streak Display */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Flame className="h-5 w-5 text-yellow-300" />
          <span className="font-semibold">{userProgress.dailyStreak} Day Streak</span>
        </div>
        <div className="text-sm opacity-90">
          Keep it up! 🔥
        </div>
      </div>
    </div>
  );
};

export default DailyChallenge;