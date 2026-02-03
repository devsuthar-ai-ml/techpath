import { useState, useMemo } from 'react';
import { Play, CheckCircle, XCircle, Clock, Code, Zap } from 'lucide-react';
import { practiceProblems } from '../data/roadmaps';

const Practice = () => {
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedTopic, setSelectedTopic] = useState('all');

  // Generate mock completion data
  const generateMockData = () => {
    return practiceProblems.map(problem => ({
      id: problem.id,
      title: problem.title,
      difficulty: problem.difficulty,
      topic: problem.topic,
      description: problem.description,
      completed: Math.random() > 0.5,
      timeSpent: Math.random() > 0.5 ? `${Math.floor(Math.random() * 60) + 5} mins` : null
    }));
  };

  const challenges = useMemo(() => generateMockData(), []);

  const filteredChallenges = challenges.filter(challenge => {
    const difficultyMatch = selectedDifficulty === 'all' || challenge.difficulty === selectedDifficulty;
    const topicMatch = selectedTopic === 'all' || challenge.topic === selectedTopic;
    return difficultyMatch && topicMatch;
  });

  const stats = {
    total: challenges.length,
    completed: challenges.filter(c => c.completed).length,
    easy: challenges.filter(c => c.difficulty === 'easy').length,
    medium: challenges.filter(c => c.difficulty === 'medium').length,
    hard: challenges.filter(c => c.difficulty === 'hard').length
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Practice Arena</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Sharpen your coding skills with our interactive challenges. From algorithms to data structures,
            practice with real interview-style problems.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <div className="bg-white rounded-lg p-4 shadow text-center">
            <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
            <div className="text-sm text-gray-600">Total Problems</div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow text-center">
            <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
            <div className="text-sm text-gray-600">Solved</div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow text-center">
            <div className="text-2xl font-bold text-green-500">{stats.easy}</div>
            <div className="text-sm text-gray-600">Easy</div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow text-center">
            <div className="text-2xl font-bold text-yellow-500">{stats.medium}</div>
            <div className="text-sm text-gray-600">Medium</div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow text-center">
            <div className="text-2xl font-bold text-red-500">{stats.hard}</div>
            <div className="text-sm text-gray-600">Hard</div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg p-6 shadow mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty</label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Difficulties</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Topic</label>
              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Topics</option>
                <option value="arrays">Arrays</option>
                <option value="stacks">Stacks</option>
                <option value="linked-lists">Linked Lists</option>
                <option value="trees">Trees</option>
                <option value="graphs">Graphs</option>
                <option value="dp">Dynamic Programming</option>
                <option value="strings">Strings</option>
              </select>
            </div>
          </div>
        </div>

        {/* Challenges List */}
        <div className="space-y-4">
          {filteredChallenges.map((challenge) => (
            <div key={challenge.id} className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{challenge.title}</h3>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        challenge.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
                        challenge.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {challenge.difficulty}
                      </span>
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium">
                        {challenge.topic.replace('-', ' ')}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-4">{challenge.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      {challenge.completed ? (
                        <div className="flex items-center gap-1">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span>Completed</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1">
                          <XCircle className="h-4 w-4 text-gray-400" />
                          <span>Not attempted</span>
                        </div>
                      )}
                      {challenge.timeSpent && (
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{challenge.timeSpent}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors">
                    <Play className="h-4 w-4" />
                    {challenge.completed ? 'Practice Again' : 'Solve Challenge'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mt-12 bg-white rounded-lg p-6 shadow">
          <h2 className="text-xl font-semibold mb-4">Quick Practice Sessions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg transition-colors">
              <Zap className="h-5 w-5" />
              Daily Challenge
            </button>
            <button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg transition-colors">
              <Code className="h-5 w-5" />
              Random Problem
            </button>
            <button className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded-lg transition-colors">
              <Clock className="h-5 w-5" />
              Speed Run (15 mins)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Practice;