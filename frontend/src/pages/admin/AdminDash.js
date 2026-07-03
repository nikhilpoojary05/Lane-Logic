import React from 'react';
import AdminNavbar from '../../Component/AdminNavbar';

const AdminDash = () => {
  return (
    <div style={{ display: 'flex', backgroundColor: '#f0f8ff' }}>
      <AdminNavbar />
      <div style={contentStyle}>
        <h1 style={headingStyle}>🚦 Traffic Admin Dashboard</h1>
        <p style={textStyle}>Monitor traffic data, signs, and vehicle statistics.</p>

  

        {/* Recent Alerts */}
        <h2 style={sectionHeading}>🔔 Latest Alerts</h2>
        <ul style={activityList}>
          <li>🚧 Roadblock at MG Road due to construction</li>
          <li>🏍️ New speed limit enforcement in Sector 22</li>
          <li>📸 New traffic cameras installed at 3 locations</li>
          <li>🛑 Increase in red-light violations this week</li>
        </ul>

        {/* Traffic Signs Reference */}
        <h2 style={sectionHeading}>🚸 Common Traffic Signs</h2>
        <div style={signsContainer}>
          <div style={signCard}>
            <img src="img/stop.jpg" alt="Stop Sign" style={signImage} />
            <p>🛑 Stop Sign - Come to a complete stop</p>
          </div>
          <div style={signCard}>
            <img src="img/speed-limit.jpeg" alt="Speed Limit" style={signImage} />
            <p>⚡ Speed Limit - Maximum allowed speed</p>
          </div>
          <div style={signCard}>
            <img src="img/no entry.png" alt="No Entry" style={signImage} />
            <p>🚫 No Entry - Restricted area for vehicles</p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* Styling */
const contentStyle = {
  marginLeft: '280px',
  padding: '20px',
  width: '100%',
  background: '#b3ecff',
  minHeight: '120vh',
};

const headingStyle = {
  color: '#2c3e50',
  fontSize: '26px',
};

const textStyle = {
  color: '#34495e',
  fontSize: '18px',
};

const overviewContainer = {
  display: 'flex',
  gap: '20px',
  marginTop: '20px',
};

const cardStyle = {
  background: '#dff9fb',
  padding: '20px',
  borderRadius: '10px',
  width: '200px',
  textAlign: 'center',
  boxShadow: '2px 2px 10px rgba(0,0,0,0.1)',
};

const sectionHeading = {
  marginTop: '30px',
  color: '#2c3e50',
};

const activityList = {
  listStyle: 'none',
  padding: '0',
};

const signsContainer = {
  display: 'flex',
  gap: '20px',
  marginTop: '10px',
};

const signCard = {
  background: '#f8f9fa',
  padding: '10px',
  borderRadius: '10px',
  textAlign: 'center',
  boxShadow: '2px 2px 5px rgba(0,0,0,0.1)',
};

const signImage = {
  width: '80px',
  height: '80px',
  marginBottom: '10px',
};

export default AdminDash;
