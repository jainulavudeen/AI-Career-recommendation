import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { Navbar } from './components/Navbar';
import { Chatbot } from './components/Chatbot';
import { Landing } from './pages/Landing';
import { Auth } from './pages/Auth';
import { Questionnaire } from './pages/Questionnaire';
import { Dashboard } from './pages/Dashboard';
import { Recommendations } from './pages/Recommendations';
import { CareerDetail } from './pages/CareerDetail';
import { Explorer } from './pages/Explorer';

type Page = 'landing' | 'login' | 'register' | 'questionnaire' | 'chatbot' | 'dashboard' | 'recommendations' | 'career-detail' | 'explorer';

function AppContent() {
  const { user, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [pageData, setPageData] = useState<any>(null);

  const handleNavigate = (page: string, data?: any) => {
    setCurrentPage(page as Page);
    if (data) {
      setPageData(data);
    } else {
      setPageData(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-300">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {(currentPage !== 'landing' && currentPage !== 'login' && currentPage !== 'register') && (
        <Navbar onNavigate={handleNavigate} currentPage={currentPage} />
      )}

      {currentPage === 'landing' && <Landing onNavigate={handleNavigate} />}
      {currentPage === 'login' && <Auth mode="login" onNavigate={handleNavigate} />}
      {currentPage === 'register' && <Auth mode="register" onNavigate={handleNavigate} />}
      {currentPage === 'questionnaire' && user && <Questionnaire onNavigate={handleNavigate} />}
      {currentPage === 'chatbot' && user && (
        <div className="min-h-screen pt-20 flex items-center justify-center">
          <div className="text-center max-w-2xl mx-auto px-4">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Great! Your Profile is Complete
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              You can now chat with our AI advisor anytime using the chat button, or explore your personalized career recommendations.
            </p>
            <button
              onClick={() => handleNavigate('dashboard')}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl text-lg font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all shadow-lg"
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      )}
      {currentPage === 'dashboard' && user && <Dashboard onNavigate={handleNavigate} />}
      {currentPage === 'recommendations' && user && <Recommendations onNavigate={handleNavigate} />}
      {currentPage === 'career-detail' && user && pageData?.career && (
        <CareerDetail career={pageData.career} onNavigate={handleNavigate} />
      )}
      {currentPage === 'explorer' && user && <Explorer onNavigate={handleNavigate} />}

      {user && currentPage !== 'landing' && currentPage !== 'login' && currentPage !== 'register' && (
        <Chatbot />
      )}
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
