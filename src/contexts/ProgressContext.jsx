import { createContext, useContext, useState, useEffect } from 'react';

const ProgressContext = createContext();

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};

export const ProgressProvider = ({ children }) => {
  const [userProgress, setUserProgress] = useState(() => {
    const saved = localStorage.getItem('techpath_progress');
    return saved ? JSON.parse(saved) : {
      currentPhase: 0,
      completedPhases: [],
      dailyStreak: 0,
      lastCodingDate: null,
      completedProjects: [],
      solvedProblems: 0,
      certifications: [],
      skills: {},
      achievements: [],
      settings: {
        goals: {
          faang: false,
          startup: false,
          research: false
        },
        notifications: {
          daily: true,
          weekly: true
        },
        theme: {
          dark: false
        },
        schedule: {
          hours: '2'
        },
        privacy: {
          analytics: false,
          personalization: true
        }
      }
    };
  });

  // Save progress to localStorage
  useEffect(() => {
    localStorage.setItem('techpath_progress', JSON.stringify(userProgress));
  }, [userProgress]);

  const updateProgress = (updates) => {
    setUserProgress(prev => ({ ...prev, ...updates }));
  };

  const completeProject = (projectId) => {
    setUserProgress(prev => ({
      ...prev,
      completedProjects: [...prev.completedProjects, projectId]
    }));
  };

  const updateStreak = () => {
    const today = new Date().toDateString();
    const lastDate = userProgress.lastCodingDate;

    if (lastDate === today) return; // Already coded today

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    if (lastDate === yesterday.toDateString()) {
      // Continue streak
      updateProgress({
        dailyStreak: userProgress.dailyStreak + 1,
        lastCodingDate: today
      });
    } else {
      // Reset streak
      updateProgress({
        dailyStreak: 1,
        lastCodingDate: today
      });
    }
  };

  const addAchievement = (achievement) => {
    setUserProgress(prev => ({
      ...prev,
      achievements: [...prev.achievements, achievement]
    }));
  };

  const updateUserSettings = (newSettings) => {
    setUserProgress(prev => ({
      ...prev,
      settings: { ...prev.settings, ...newSettings }
    }));
  };

  return (
    <ProgressContext.Provider value={{
      userProgress,
      updateProgress,
      completeProject,
      updateStreak,
      addAchievement,
      updateUserSettings
    }}>
      {children}
    </ProgressContext.Provider>
  );
};