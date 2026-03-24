import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import api from '../../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await api.get('/analytics/dashboard');
        setStats(response.data);
      } catch (err) {
        setError('Failed to load dashboard data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) return <div className="flex justify-center items-center h-screen">Loading dashboard...</div>;
  if (error) return <div className="text-red-500 p-8">{error}</div>;
  if (!stats) return <div>No data available</div>;

  const classData = stats.popular_classes.map((item) => ({ name: `Class ${item.class_id}`, bookings: item.count }));
  const trainerData = stats.trainer_utilization.map((item) => ({ name: `Trainer ${item.trainer_id}`, sessions: item.count }));
  const peakHourData = stats.peak_hours.map((item) => ({ hour: `${item.hour}:00`, bookings: item.count }));

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
          <div className="space-x-2">
            <Link to="/admin/trainers" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition">Manage Trainers</Link>
            <Link to="/admin/classes" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition">Manage Classes</Link>
            <Link to="/admin/memberships" className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition">View Memberships</Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            { title: 'Total Appointments', value: stats.total_appointments },
            { title: "Today's Appointments", value: stats.today_appointments },
            { title: 'Active Members', value: stats.active_members },
            { title: 'Trial Members', value: stats.trial_members }
          ].map((card, idx) => (
            <div key={idx} className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-gray-500 text-sm font-medium">{card.title}</h3>
              <p className="text-2xl font-bold text-gray-800">{card.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Popular Classes</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={classData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="bookings" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Trainer Utilization</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={trainerData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="sessions" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-md lg:col-span-2">
            <h2 className="text-xl font-semibold mb-4">Peak Hours</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={peakHourData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="bookings" stroke="#8b5cf6" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;