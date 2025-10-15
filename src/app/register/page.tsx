'use client';

import React, { useState, FormEvent } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { FaEnvelope, FaLock, FaUser, FaUserPlus } from 'react-icons/fa';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const Register: React.FC = () => {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [localError, setLocalError] = useState<string>('');
  const [role, setRole] = useState<'user' | 'admin'>('user');

  const { register, error, isLoading } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLocalError('');

    if (password !== confirmPassword) {
      setLocalError('Passwords do not match');
      return;
    }

    const response = await register({ name, email, password, role });
    if (response) router.push('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-purple-50">
      <div className="w-full max-w-md p-8 space-y-6 bg-white shadow-2xl rounded-xl">
        <h2 className="text-3xl font-bold text-center text-purple-600">Register</h2>
        <p className="text-center text-purple-500">Create your account</p>

        {(localError || error) && (
          <div className="p-3 bg-red-100 text-red-700 rounded-md text-center">
            {localError || error?.message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <FaUser className="absolute top-3 left-3 text-purple-500" />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              className="w-full pl-10 pr-4 py-2 border border-purple-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 text-purple-600 placeholder-purple-300"
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-purple-600">Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as 'user' | 'admin')}
              className="w-full py-2 px-3 border border-purple-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 text-purple-600"
            >
              <option value="user">Student</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div className="relative">
            <FaEnvelope className="absolute top-3 left-3 text-purple-500" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full pl-10 pr-4 py-2 border border-purple-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 text-purple-600 placeholder-purple-300"
              required
            />
          </div>

          <div className="relative">
            <FaLock className="absolute top-3 left-3 text-purple-500" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full pl-10 pr-4 py-2 border border-purple-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 text-purple-600 placeholder-purple-300"
              required
            />
          </div>

          <div className="relative">
            <FaLock className="absolute top-3 left-3 text-purple-500" />
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm password"
              className="w-full pl-10 pr-4 py-2 border border-purple-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 text-purple-600 placeholder-purple-300"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center py-2 px-4 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors disabled:bg-purple-400 disabled:cursor-not-allowed"
          >
            <FaUserPlus className="mr-2" />
            {isLoading ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="text-center text-purple-500">
          Already have an account?{' '}
          <Link href="/" className="text-purple-700 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;


