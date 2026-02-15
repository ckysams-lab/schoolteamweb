// Version 1.1: Hero Section with Animated Counters

import React, { useState, useEffect } from 'react';
// For styling, you can create and import App.css
// import './App.css'; 

// ----- Reusable StatisticCounter Component -----
// This component displays a number that animates from 0 to a target value.
const StatisticCounter = ({ target, label, suffix }) => {
  const [count, setCount] = useState(0);
  const duration = 2000; // Animation duration in milliseconds (2 seconds)

  useEffect(() => {
    let start = 0;
    const end = parseInt(target);
    if (start === end) return;

    // Calculate increment and interval time
    const total_steps = duration / 10; // Run every 10ms for smooth animation
    const increment = end / total_steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(start));
      }
    }, 10);

    return () => clearInterval(timer); // Cleanup on component unmount
  }, [target]);

  return (
    <div className="statistic-item" style={{ margin: '0 20px', textAlign: 'center' }}>
      <h2 style={{ fontSize: '3rem', margin: 0 }}>
        {count}{suffix}
      </h2>
      <p style={{ fontSize: '1rem', margin: 0 }}>{label}</p>
    </div>
  );
};


// ----- HeroSection Component -----
// This component represents the first layer: The "Wow" Factor
const HeroSection = () => {
  // Placeholder styles - ideally these should be in a CSS file
  const heroStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '60px 20px',
    background: '#f0f0f0', // Placeholder background, can be replaced with an image or video
    color: '#333',
    textAlign: 'center',
  };

  const statsContainerStyle = {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '30px',
  };

  return (
    <section style={heroStyle}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>體育發展願景與規模</h1>
      <p>在3秒內抓住家長的眼球，展示學校體育的蓬勃氣氛</p>
      <div style={statsContainerStyle}>
        <StatisticCounter target="300" suffix="+" label="全校運動員總人數" />
        <StatisticCounter target="15" suffix="隊" label="校隊與興趣班總數" />
        <StatisticCounter target="5000" suffix="+ 小時" label="全年訓練總時數" />
      </div>
    </section>
  );
};


// ----- Main App Component -----
function App() {
  return (
    <div className="App">
      {/* Layer 1: The "Wow" Factor */}
      <HeroSection />

      {/* We will add Layer 2, 3, and 4 here in subsequent versions */}
      <div style={{padding: '20px', textAlign: 'center'}}>
        <p>第二、三、四層內容建設中...</p>
      </div>

      <footer>
        <p style={{textAlign: 'center', marginTop: '50px'}}>&copy; 2023 [您的學校名稱]. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
