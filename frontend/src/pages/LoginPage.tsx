import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';

const LoginPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Add your authentication logic here
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div className="min-h-screen bg-veryGrey flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-whiteSecond rounded-2xl shadow-xl overflow-hidden w-full max-w-md"
      >
        <div className="p-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8 font-oswald">
            {isLogin ? 'Welcome Back!' : 'Create Account'}
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <div>
                <Label className="text-gray-600 block mb-2 font-oswald">Full Name</Label>
                <Input
                  type="text"
                  className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-200"
                  placeholder="Enter your name"
                />
              </div>
            )}
            
            <div>
              <Label className="text-gray-600 block mb-2 font-oswald">Username</Label>
              <Input
                type="email"
                className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-200"
                placeholder="Enter your username"
              />
            </div>

            <div>
              <Label className="text-gray-600 block mb-2 font-oswald">Password</Label>
              <Input
                type="password"
                className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-200"
                placeholder="Enter your password"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full py-3 rounded-lg text-white font-oswald transition duration-200 ${
                isLoading
                  ? 'bg-purple-400 cursor-not-allowed'
                  : 'bg-blue hover:bg-blue-700'
              }`}
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 border-t-2 border-white rounded-full animate-spin"></div>
                </div>
              ) : (
                isLogin ? 'Sign In' : 'Create Account'
              )}
            </motion.button>
          </form>

          <div className="mt-6 text-center">
            <Button
              onClick={() => setIsLogin(!isLogin)}
              className="bg-transparent hover:bg-transparent shadow-none text-blue hover:text-blue-700 transition duration-200"
            >
              {isLogin
                ? "Don't have an account? Sign up"
                : 'Already have an account? Sign in'}
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;