const Dashboard = () => {
  return (
    <div style={{
      textAlign: 'center',
      animation: 'fadeIn 0.8s ease-in-out'
    }}>
      <h1 style={{
        fontSize: '48px',
        fontWeight: '700',
        marginBottom: '20px',
        background: 'linear-gradient(90deg, #5f6fff, #9f7aea)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        WebkitTextStroke: '1px rgba(95, 111, 255, 0.5)'
      }}>Welcome to the Dashboard</h1>
      <p style={{
        fontSize: '18px',
        marginTop: '10px',
        color: '#34495e'
      }}>You have successfully logged in.</p>
    </div>
  );
};

export default Dashboard;
