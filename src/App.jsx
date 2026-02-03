import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { ProgressProvider } from './contexts/ProgressContext';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import Home from './pages/Home';
import AIML from './pages/AIML';
import Practice from './pages/Practice';
import Profile from './pages/Profile';
import PricingPage from './pages/PricingPage';
import Login from './pages/Login';
import Signup from './pages/Signup';
// Import other pages as we create them
// import Data from './pages/Data';
// etc.

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ProgressProvider>
          <Router>
            <div className="min-h-screen flex flex-col">
              <Header />
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/ai-ml" element={<AIML />} />
                  <Route path="/practice" element={<Practice />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/pricing" element={<PricingPage />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />
                  {/* Add more routes as pages are created */}
                  {/* <Route path="/data" element={<Data />} /> */}
                  {/* <Route path="/cyber" element={<Cyber />} /> */}
                  {/* <Route path="/fullstack" element={<FullStack />} /> */}
                  {/* <Route path="/devops" element={<DevOps />} /> */}
                  {/* <Route path="/cloud" element={<Cloud />} /> */}
                </Routes>
              </main>
              <Footer />
            </div>
          </Router>
        </ProgressProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
