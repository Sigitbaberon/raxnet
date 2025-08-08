import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../components/Logo';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
        setIsLoading(false);
        setIsSubmitted(true);
    }, 1500);
  };
  
  const MailIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
    </svg>
  );

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-900 text-white p-4">
      <div className="w-full max-w-md mx-auto">
        <div className="text-center mb-10">
          <Logo className="h-14 w-auto inline-block" />
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl shadow-2xl shadow-blue-500/10 border border-gray-700">
          {isSubmitted ? (
            <div className="text-center">
                <h2 className="text-2xl font-bold text-center mb-2">Check Your Email</h2>
                <p className="text-center text-gray-400 mb-6">
                    We have sent a password reset link to <span className="font-semibold text-white">{email}</span>.
                </p>
                <Link to="/" className="font-medium text-blue-400 hover:text-blue-300">
                    &larr; Back to Sign In
                </Link>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-bold text-center mb-2">Forgot Password?</h2>
              <p className="text-center text-gray-400 mb-6">No worries, we'll send you reset instructions.</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <Input
                  id="email"
                  label="Email Address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  icon={MailIcon}
                />
                
                <div>
                  <Button type="submit" isLoading={isLoading} className="w-full">
                    {isLoading ? 'Sending...' : 'Send Reset Link'}
                  </Button>
                </div>
              </form>
            </>
          )}

          {!isSubmitted && (
            <p className="mt-8 text-center text-sm text-gray-400">
                <Link to="/" className="font-medium text-blue-400 hover:text-blue-300">
                &larr; Back to Sign In
                </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};