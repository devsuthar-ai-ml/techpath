import { CheckCircle, Clock, BookOpen, Code, Brain, Database, Target, Users, Award, Zap, AlertTriangle, TrendingUp, Calendar, Star } from 'lucide-react';
import { roadmaps } from '../data/roadmaps';

const AIML = () => {
  const roadmap = roadmaps.aiml;

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-8 mb-12">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">{roadmap.title}</h1>
            <p className="text-xl mb-6 max-w-4xl mx-auto">{roadmap.description}</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white/10 rounded-lg p-4">
                <Calendar className="h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold">{roadmap.duration}</div>
                <div className="text-sm opacity-90">Total Duration</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <Clock className="h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold">{roadmap.commitment}</div>
                <div className="text-sm opacity-90">Weekly Commitment</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <Target className="h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold">{roadmap.targetCompanies.length}+</div>
                <div className="text-sm opacity-90">Target Companies</div>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              {roadmap.targetCompanies.map((company, index) => (
                <span key={index} className="bg-white/20 px-3 py-1 rounded-full text-sm">
                  {company}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Common Problems & Solutions */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center flex items-center justify-center gap-2">
            <AlertTriangle className="h-8 w-8 text-red-500" />
            Common Problems & Solutions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {roadmap.commonProblems.map((item, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{item.problem}</h3>
                <p className="text-gray-600">{item.solution}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Consistency Strategies */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center flex items-center justify-center gap-2">
            <Zap className="h-8 w-8 text-yellow-500" />
            Consistency Strategies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {roadmap.consistencyStrategies.map((strategy, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{strategy.title}</h3>
                <p className="text-gray-600 mb-4">{strategy.description}</p>
                <ul className="space-y-2">
                  {strategy.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Detailed Roadmap */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Detailed Learning Roadmap</h2>
          <div className="space-y-8">
            {roadmap.phases.map((phase, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{phase.title}</h3>
                    <div className="flex items-center gap-4 text-gray-600">
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {phase.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <TrendingUp className="h-4 w-4" />
                        {phase.weeklyHours} hours/week
                      </span>
                    </div>
                    <p className="text-gray-700 mt-2">{phase.focus}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-blue-600">Phase {index + 1}</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Skills */}
                  <div>
                    <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <Star className="h-5 w-5 text-yellow-500" />
                      Key Skills
                    </h4>
                    <ul className="space-y-2">
                      {phase.skills.map((skill, skillIndex) => (
                        <li key={skillIndex} className="flex items-center gap-2 text-gray-600">
                          <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Daily Practice */}
                  <div>
                    <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <Zap className="h-5 w-5 text-blue-500" />
                      Daily Practice Routine
                    </h4>
                    <ul className="space-y-2">
                      {phase.dailyPractice.map((practice, practiceIndex) => (
                        <li key={practiceIndex} className="flex items-center gap-2 text-gray-600">
                          <Clock className="h-4 w-4 text-blue-500 flex-shrink-0" />
                          {practice}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Projects */}
                <div className="mt-6">
                  <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    <Code className="h-5 w-5 text-purple-500" />
                    Hands-on Projects
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {phase.projects.map((project, projectIndex) => (
                      <div key={projectIndex} className="bg-gray-50 rounded-lg p-3 text-sm text-gray-700">
                        • {project}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Resources */}
                <div className="mt-6">
                  <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-green-500" />
                    Recommended Resources
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {phase.resources.map((resource, resourceIndex) => (
                      <div key={resourceIndex} className="text-sm text-gray-600">
                        • {resource}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Milestones */}
                <div className="mt-6 bg-blue-50 rounded-lg p-4">
                  <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    <Award className="h-5 w-5 text-blue-600" />
                    Phase Milestones
                  </h4>
                  <ul className="space-y-2">
                    {phase.milestones.map((milestone, milestoneIndex) => (
                      <li key={milestoneIndex} className="flex items-center gap-2 text-gray-700">
                        <Target className="h-4 w-4 text-blue-600 flex-shrink-0" />
                        {milestone}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Interview Preparation */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center flex items-center justify-center gap-2">
            <Users className="h-8 w-8 text-indigo-500" />
            Interview Preparation by Company Type
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {roadmap.interviewPrep.map((prep, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{prep.company}</h3>
                <div className="mb-4">
                  <h4 className="font-medium text-gray-700 mb-2">Focus Areas:</h4>
                  <ul className="space-y-1">
                    {prep.focus.map((focus, focusIndex) => (
                      <li key={focusIndex} className="text-sm text-gray-600">• {focus}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-gray-700 mb-2">Resources:</h4>
                  <ul className="space-y-1">
                    {prep.resources.map((resource, resourceIndex) => (
                      <li key={resourceIndex} className="text-sm text-gray-600">• {resource}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Career Outcomes */}
        <section className="bg-white rounded-xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Career Opportunities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">Entry Level (0-2 years)</h3>
              <ul className="space-y-2 text-gray-600">
                {roadmap.careers.slice(0, 3).map((career, index) => (
                  <li key={index}>• {career}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Senior Level (3+ years)</h3>
              <ul className="space-y-2 text-gray-600">
                {roadmap.careers.slice(3).map((career, index) => (
                  <li key={index}>• {career}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Success Rate Boosters</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-3xl font-bold text-green-600">85%</div>
                <div className="text-sm text-gray-600">Higher job placement rate</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600">60%</div>
                <div className="text-sm text-gray-600">Faster career progression</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600">2.5x</div>
                <div className="text-sm text-gray-600">Higher starting salary</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AIML;