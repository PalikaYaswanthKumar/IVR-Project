// src/staff/layout/StaffLayout.jsx
import { Outlet, Link, useNavigate } from 'react-router-dom';

const StaffLayout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('staff_session');
    navigate('/staff/login');
  };

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <div style={styles.logo}>
          <h3 style={styles.logoText}>Clinic Staff</h3>
        </div>
        
        <nav style={styles.nav}>
          <Link to="/staff/dashboard" style={styles.navLink}>
            📊 Dashboard
          </Link>
          <Link to="/staff/appointments" style={styles.navLink}>
            📋 Appointments
          </Link>
          <Link to="/staff/calendar" style={styles.navLink}>
            📅 Calendar
          </Link>
          <Link to="/staff/patients" style={styles.navLink}>
            👥 Patients
          </Link>
          <Link to="/staff/profile" style={styles.navLink}>
            👤 Profile
          </Link>
        </nav>
        
        <div style={styles.footer}>
          <button onClick={handleLogout} style={styles.logoutButton}>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={styles.main}>
        <Outlet />
      </main>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    minHeight: '100vh'
  },
  sidebar: {
    width: '250px',
    backgroundColor: '#1f2937',
    color: 'white',
    display: 'flex',
    flexDirection: 'column'
  },
  logo: {
    padding: '20px',
    borderBottom: '1px solid #374151'
  },
  logoText: {
    margin: 0,
    fontSize: '20px'
  },
  nav: {
    flex: 1,
    padding: '20px 0'
  },
  navLink: {
    display: 'block',
    padding: '12px 20px',
    color: '#d1d5db',
    textDecoration: 'none',
    fontSize: '16px',
    borderLeft: '3px solid transparent',
    '&:hover': {
      backgroundColor: '#374151',
      color: 'white'
    }
  },
  footer: {
    padding: '20px',
    borderTop: '1px solid #374151'
  },
  logoutButton: {
    width: '100%',
    padding: '10px',
    backgroundColor: '#ef4444',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  },
  main: {
    flex: 1,
    backgroundColor: '#f9fafb',
    overflowY: 'auto'
  }
};

export default StaffLayout;