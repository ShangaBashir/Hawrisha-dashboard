import { useState } from 'react';
import AdminDashboard from './components/AdminDashboard';
import DashboardLogin from './components/DashboardLogin';

function App() {
  const [dashboardUser, setDashboardUser] = useState(() => {
    const saved = localStorage.getItem('dashboard_user');
    return saved ? JSON.parse(saved) : null;
  });

  const handleLoginSuccess = (firstName, email, role, storeName) => {
    const user = { firstName, email, role, storeName };
    setDashboardUser(user);
    localStorage.setItem('dashboard_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setDashboardUser(null);
    localStorage.removeItem('dashboard_user');
  };

  if (!dashboardUser) {
    return (
      <DashboardLogin onLoginSuccess={handleLoginSuccess} />
    );
  }

  return (
    <AdminDashboard
      currentUserEmail={dashboardUser.email}
      currentUserRole={dashboardUser.role}
      currentUserStoreName={dashboardUser.storeName}
      onBackToHome={() => {
        window.location.href = 'http://localhost:5173/';
      }}
      onLogout={handleLogout}
      onViewProduct={(product) => {
        console.log("View product on storefront", product);
        window.open(`http://localhost:5173/`, '_blank');
      }}
      onViewStore={(storeId, storeName) => {
        console.log("View store on storefront", storeId, storeName);
        window.open(`http://localhost:5173/`, '_blank');
      }}
    />
  );
}

export default App;
