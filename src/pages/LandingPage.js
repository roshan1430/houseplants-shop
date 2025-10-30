import React from 'react';
import { useNavigate } from 'react-router-dom';

function LandingPage() {
  const navigate = useNavigate();
  return (
    <div style={{ textAlign: 'center', padding: '60px' }}>
      <h1>Welcome to Houseplants Shop 🌿</h1>
      <p>Your one-stop shop for beautiful indoor plants.</p>
      <button onClick={() => navigate('/products')}>Get Started</button>
    </div>
  );
}
export default LandingPage;
