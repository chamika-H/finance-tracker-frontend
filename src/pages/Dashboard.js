import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import '../styles/Dashboard.css';

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  // Redirect to login if not authenticated
  if (!user) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const features = [
    {
      icon: '📋',
      title: 'Expenses',
      description: 'Track all your income and expenses with detailed records and categories'
    },
    {
      icon: '📊',
      title: 'Reports',
      description: 'Generate detailed financial reports and get analytics insights'
    },
    {
      icon: '💰',
      title: 'Budgets',
      description: 'Set and monitor budget limits for different spending categories'
    },
    {
      icon: '🎯',
      title: 'Savings Goals',
      description: 'Create and track your long-term financial savings objectives'
    },
    
    {
      icon: '🏦',
      title: 'Sync',
      description: 'Manage your account settings, profile and preferences'
    }
  ];

  return (
    <div className="dashboard-wrapper">
      {/* Header */}
      <div className="dashboard-header">
        <div className="header-left">
          <h1>💰 Personal Money Management System</h1>
        </div>
        <div className="header-right">
          <div className="user-info">
            <span>👤</span>
            <span>{user.name}</span>
          </div>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="dashboard-content">
        <div className="content-wrapper">
          {/* Welcome Section */}
          <div className="welcome-card">
            <h2>Welcome back, {user.name}! 👋</h2>
            <p>Manage your personal finances efficiently with our comprehensive money management system</p>
          </div>

          {/* Feature Cards Grid */}
          <div className="feature-grid">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="feature-card"
                onClick={() => {
                  if (feature.title === 'Expenses') navigate('/expenses');
                  else if (feature.title === 'Reports') navigate('/reports');
                  else if (feature.title === 'Budgets') navigate('/budgets');
                  else if (feature.title === 'Savings Goals') navigate('/savings');
                  else if (feature.title === 'Sync') navigate('/sync');
                  
                }}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Empty State Message */}
          <div className="empty-state">
            <div className="empty-state-icon">🚀</div>
            <h3>Ready to Get Started?</h3>
            <p>Click on any feature above to begin managing your finances. Start tracking your first transaction today!</p>
          </div>
        </div>
      </div>
    </div>
  );
}
