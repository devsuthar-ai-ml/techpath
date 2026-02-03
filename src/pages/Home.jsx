import { ArrowRight, BookOpen, Code, Shield, Cloud, Database, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const paths = [
    {
      title: 'AI & Machine Learning',
      description: 'Master artificial intelligence, deep learning, and ML algorithms',
      icon: Code,
      path: '/ai-ml',
      color: 'bg-blue-500'
    },
    {
      title: 'Data Science',
      description: 'Learn data analysis, visualization, and statistical modeling',
      icon: Database,
      path: '/data',
      color: 'bg-green-500'
    },
    {
      title: 'Cybersecurity',
      description: 'Protect systems and networks from digital threats',
      icon: Shield,
      path: '/cyber',
      color: 'bg-red-500'
    },
    {
      title: 'Full Stack Development',
      description: 'Build complete web applications from front to back',
      icon: Code,
      path: '/fullstack',
      color: 'bg-purple-500'
    },
    {
      title: 'DevOps',
      description: 'Automate deployment and manage infrastructure',
      icon: Settings,
      path: '/devops',
      color: 'bg-orange-500'
    },
    {
      title: 'Cloud Computing',
      description: 'Deploy and scale applications in the cloud',
      icon: Cloud,
      path: '/cloud',
      color: 'bg-cyan-500'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Your Complete Tech Career Journey
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Master the most in-demand tech skills with structured learning paths,
            hands-on practice, and real-world projects. From beginner to expert.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/practice"
              className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-colors"
            >
              <span>Start Learning</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
            <button className="border border-white text-white hover:bg-white hover:text-slate-900 px-8 py-3 rounded-lg font-semibold transition-colors">
              Explore Paths
            </button>
          </div>
        </div>
      </section>

      {/* Learning Paths */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Path</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Select from our comprehensive learning paths designed by industry experts
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {paths.map((path, index) => (
              <Link
                key={index}
                to={path.path}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6 group"
              >
                <div className={`w-12 h-12 ${path.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <path.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{path.title}</h3>
                <p className="text-gray-600 mb-4">{path.description}</p>
                <div className="flex items-center text-blue-600 font-medium">
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose TechPath?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <BookOpen className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Structured Learning</h3>
              <p className="text-gray-600">Follow proven learning paths with clear milestones and objectives</p>
            </div>
            <div className="text-center">
              <Code className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Hands-on Practice</h3>
              <p className="text-gray-600">Apply your knowledge with interactive coding challenges and projects</p>
            </div>
            <div className="text-center">
              <Shield className="h-12 w-12 text-red-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Industry Ready</h3>
              <p className="text-gray-600">Learn skills that employers are looking for in today's market</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Career?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of successful developers who have landed their dream jobs with TechPath.
            Lifetime access, no recurring fees.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/pricing"
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              View Pricing Plans
            </Link>
            <Link
              to="/ai-ml"
              className="border border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Start Free Trial
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
