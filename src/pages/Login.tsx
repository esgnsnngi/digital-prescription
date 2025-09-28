import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AlertCircle, Stethoscope, User, Pill } from 'lucide-react';
import { loginUser } from '../utils/auth';

interface LocationState {
  message?: string;
}

type UserRole = 'doctor' | 'patient' | 'medical';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState((location.state as LocationState)?.message || '');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!identifier || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (loginUser(identifier, password)) {
      switch (selectedRole) {
        case 'doctor':
          navigate('/doctor/dashboard');
          break;
        case 'patient':
          navigate('/patient/dashboard');
          break;
        case 'medical':
          navigate('/medical/dashboard');
          break;
      }
    } else {
      setError('Invalid login credentials');
    }
  };

  const roleCards = [
    {
      role: 'doctor' as UserRole,
      title: 'Doctor Login',
      icon: Stethoscope,
      description: 'Access patient records and write prescriptions'
    },
    {
      role: 'patient' as UserRole,
      title: 'Patient Login',
      icon: User,
      description: 'View your medical history and prescriptions'
    },
    {
      role: 'medical' as UserRole,
      title: 'Medical Store Login',
      icon: Pill,
      description: 'Verify prescriptions'
    }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-white">
            Sign in to your account
          </h2>
        </div>

        {!selectedRole ? (
          <div className="grid md:grid-cols-3 gap-6">
            {roleCards.map(({ role, title, icon: Icon, description }) => (
              <button
                key={role}
                onClick={() => setSelectedRole(role)}
                className="bg-gray-800 p-6 rounded-lg text-left hover:bg-gray-700 transition-colors border-2 border-transparent hover:border-purple-500 focus:outline-none focus:border-purple-500"
              >
                <Icon className="h-12 w-12 text-purple-500 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
                <p className="text-gray-400">{description}</p>
              </button>
            ))}
          </div>
        ) : (
          <div className="max-w-md mx-auto">
            <button
              onClick={() => setSelectedRole(null)}
              className="text-purple-400 hover:text-purple-300 mb-6 flex items-center gap-2"
            >
              ← Back to role selection
            </button>
            
            <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
              {error && (
                <div className="flex items-center p-4 text-red-500 bg-red-100 rounded-md">
                  <AlertCircle className="h-5 w-5 mr-2" />
                  <span>{error}</span>
                </div>
              )}
              
              {success && (
                <div className="flex items-center p-4 text-green-500 bg-green-100 rounded-md">
                  <span>{success}</span>
                </div>
              )}

              <div className="rounded-md shadow-sm -space-y-px">
                <div>
                  <label htmlFor="identifier" className="sr-only">
                    {selectedRole === 'patient' ? 'UHID' : 'Email address'}
                  </label>
                  <input
                    id="identifier"
                    name="identifier"
                    type={selectedRole === 'patient' ? 'text' : 'email'}
                    autoComplete={selectedRole === 'patient' ? 'off' : 'email'}
                    required
                    className="auth-input rounded-t-md"
                    placeholder={selectedRole === 'patient' ? 'Enter your UHID' : 'Email address'}
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    maxLength={selectedRole === 'patient' ? 14 : undefined}
                  />
                </div>
                <div>
                  <label htmlFor="password" className="sr-only">Password</label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    className="auth-input rounded-b-md"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                >
                  Sign in
                </button>
              </div>
            </form>
            
            <div className="text-center mt-4">
              <p className="text-sm text-gray-400">
                {selectedRole === 'patient' ? (
                  <>
                    First time user?{' '}
                    <Link to="/patient/register" className="font-medium text-purple-400 hover:text-purple-500">
                      Register with UHID
                    </Link>
                  </>
                ) : (
                  <>
                    Don't have an account?{' '}
                    <Link to="/signup" className="font-medium text-purple-400 hover:text-purple-500">
                      Sign up here
                    </Link>
                  </>
                )}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;