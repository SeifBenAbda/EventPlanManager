import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import useAuth from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo-square.svg';
import loginImage from '../assets/login-page-image.svg';

const LoginPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { handleLogin } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const res = await handleLogin(username, password, () => navigate('/dashboard'));
    if (!res) {
      setError('Invalid username or password');
    }
    setIsLoading(false);
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };

  return (
    <div className="min-h-screen bg-blue-300 flex items-center justify-center gap-20 p-4 bg-cover bg-center select-none" >

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-whiteSecond rounded-3xl shadow-xl overflow-hidden w-full max-w-md mr-10"
      > 
        <div className="p-8 select-none">
          <img src={logo} alt="logo" className="select-none w-50 max-w-[200px] mx-auto" />

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label className="text-gray-600 block mb-2 font-Verdana">Username</Label>
              <Input
                type="text"
                className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-200"
                placeholder="Enter your username"
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div>
              <Label className="text-gray-600 block mb-2 font-Verdana">Password</Label>
              <Input
                type="password"
                className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-200"
                placeholder="Enter your password"
                onChange={handlePasswordChange}
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full py-3 rounded-lg text-white font-Verdana transition duration-200 ${isLoading
                ? 'bg-customblue cursor-not-allowed'
                : 'bg-customblue hover:bg-customblue'
                }`}
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 border-t-2 border-white rounded-full animate-spin"></div>
                </div>
              ) : (
                'Sign In'
              )}
            </motion.button>
            {error && (
                <div className="text-center text-red-500">
                {error}
                </div>
            )}
          </form>
        </div>
      </motion.div>

      <img 
        src={loginImage} 
        alt="Login Illustration" 
        className="max-w-3xl lg:w-full select-non hidden md:block"
      />
    </div>
  );
};

export default LoginPage;
