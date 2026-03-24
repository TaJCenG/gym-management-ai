import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')` }}></div>
      <div className="relative container mx-auto px-4 py-16 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-4">Welcome to <span className="text-blue-600">FitGym AI</span></h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-8">Your personal AI fitness assistant</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/booking" className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-8 rounded-full shadow-lg transition transform hover:scale-105">
            Book Free Trial
          </Link>
          <Link to="/ai-chat" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full shadow-lg transition transform hover:scale-105">
            Talk to AI Coach
          </Link>
        </div>

        {/* Feature Cards */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
            <div className="text-blue-600 text-4xl mb-4">🏋️‍♂️</div>
            <h3 className="text-xl font-bold mb-2">Personalized Plans</h3>
            <p className="text-gray-600">Get workout plans tailored to your goals and fitness level.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
            <div className="text-blue-600 text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-bold mb-2">AI Coach</h3>
            <p className="text-gray-600">Chat with our AI assistant to get expert guidance anytime.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
            <div className="text-blue-600 text-4xl mb-4">📅</div>
            <h3 className="text-xl font-bold mb-2">Easy Booking</h3>
            <p className="text-gray-600">Book personal trainers or group classes in just a few clicks.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;