import React from 'react';
import './Stats.css';

const Stats = () => {
  const stats = [
    {
      number: "125,000+",
      label: "Socios Activos",
      description: "La familia más grande del fútbol",
      icon: "👥"
    },
    {
      number: "42",
      label: "Títulos Ganados",
      description: "Historia de éxitos y gloria",
      icon: "🏆"
    },
    {
      number: "100+",
      label: "Años de Historia",
      description: "Tradición desde 1923",
      icon: "📅"
    },
    {
      number: "98%",
      label: "Satisfacción",
      description: "Socios felices y orgullosos",
      icon: "⭐"
    }
  ];

  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-content">
                <h3 className="stat-number">{stat.number}</h3>
                <p className="stat-label">{stat.label}</p>
                <p className="stat-description">{stat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;