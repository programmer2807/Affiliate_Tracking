import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [affiliates, setAffiliates] = useState([]);
  const [selectedAffiliate, setSelectedAffiliate] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAffiliates = async () => {
      try {
        setLoading(true);
        setError('');
        const response = await axios.get('http://localhost:8080/api/affiliate');
        setAffiliates(response.data);
      } catch (error: any) {
        console.error('Error fetching affiliates:', error);
        setError(error.response?.data?.message || 'Failed to load affiliates. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchAffiliates();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedAffiliate) {
      try {
        localStorage.setItem('affiliateId', selectedAffiliate);
        navigate('/dashboard', { replace: true });
      } catch (error) {
        console.error('Navigation error:', error);
        setError('Failed to navigate to dashboard');
      }
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-center mb-6">Affiliate Login</h2>
      {loading ? (
        <div className="text-center text-gray-600">Loading affiliates...</div>
      ) : error ? (
        <div className="text-center text-red-600">{error}</div>
      ) : (
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-gray-700 mb-2">Select Affiliate</label>
            <select
              value={selectedAffiliate}
              onChange={(e) => setSelectedAffiliate(e.target.value)}
              className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select an affiliate...</option>
              {affiliates.map((affiliate: any) => (
                <option key={affiliate.id} value={affiliate.id}>
                  {affiliate.name}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={!selectedAffiliate}
          >
            Login
          </button>
        </form>
      )}
    </div>
  );
};

export default Login;
