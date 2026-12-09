
import { useState } from 'react';
import './App.css';
import ManagerDashboard from './pages/ManagerDashboard';
import EmployeeDashboard from './pages/EmployeeDashboard';

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();

    if (
      email === 'manager@crystal.com' &&
      password === 'manager123'
    ) {
      setRole('manager');
      setError('');
    } else if (
      email.endsWith('@crystal.com') &&
      email !== 'manager@crystal.com' &&
      password === 'employee123'
    ) {
      setRole('employee');
      setError('');
    } else {
      setError('Invalid email or password');
    }
  };

  const handleLogout = () => {
    setRole('');
    setEmail('');
    setPassword('');
  };

  if (role === 'manager') {
    return <ManagerDashboard onLogout={handleLogout} />;
  }

 
if (role === 'employee') {
  return (
    <EmployeeDashboard
      email={email}
      onLogout={handleLogout}
    />
  );
}

  return (
    <div className="login-container">
      <div className="login-card">

        <div className="brand">
          <div className="brand-icon">C</div>
          <h2>Crystal People</h2>
          <p>Performance Management Portal</p>
        </div>

        <div className="welcome">
          <h1>Welcome back!</h1>
          <p>Sign in to access your workspace.</p>
        </div>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="error">{error}</p>}

          <button type="submit">Sign In</button>
        </form>

        <div className="login-footer">
          Crystal Group © 2026
        </div>

      </div>
    </div>
  );
}

export default App;
