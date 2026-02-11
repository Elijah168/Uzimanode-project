import { useState } from 'react';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import logo from './assets/logo.png'; // your new logo


function App() {
  const [showLogin, setShowLogin] = useState(true);
  const [showReportModal, setShowReportModal] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      {showReportModal && (
        <ReportModal onClose={() => setShowReportModal(false)} />
      )}

      <div className="w-full max-w-md">
        <div className="text-center mb-6">
        
          <h1 className="text-4xl font-bold text-red-600 mb-4 flex items-center justify-center">
            <img src={logo} alt="UzimaNode Logo" className="w-12 h-12 mr-4" />
            UzimaNode
          </h1>

          <p className=" text-2xl font-bold text-blue-1000">Emergency Response System</p>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-xs text-gray-400 font-medium">
            sign in as staff
          </span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex gap-2 mb-6 bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setShowLogin(true)}
              className={`flex-1 py-2 rounded-lg font-semibold transition ${
                showLogin
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Login
            </button>

            <button
              onClick={() => setShowLogin(false)}
              className={`flex-1 py-2 rounded-lg font-semibold transition ${
                !showLogin
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Register
            </button>
          </div>

          {showLogin ? <LoginForm /> : <RegisterForm />}
        </div>

        <p className="text-center text-gray-600 text-sm mt-6">
          Emergency Hotline:{' '}
          <span className="font-bold text-red-600">999</span>
        </p>
      </div>
    </div>
  );
}

export default App;
