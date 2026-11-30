import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PAIN_POINTS } from '../data/painPoints';
import { analyzeAudience } from '../utils/analyzer';

export default function Dashboard() {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    type: 'Индивидуальный клиент',
    age: '26-35',
    gender: 'Смешанный',
    region: '',
    partnerName: '',
    pains: []
  });

  const [analysisResult, setAnalysisResult] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePainChange = (painId) => {
    setFormData(prev => ({
      ...prev,
      pains: prev.pains.includes(painId)
        ? prev.pains.filter(id => id !== painId)
        : [...prev.pains, painId]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (formData.pains.length === 0) {
      alert('Пожалуйста, выберите хотя бы одну боль аудитории');
      return;
    }

    const result = analyzeAudience(formData);
    setAnalysisResult(result);
    setShowResult(true);
  };

  const handleNavigateToGenerator = () => {
    navigate('/generator', { 
      state: { 
        profile: formData,
        analysis: analysisResult 
      } 
    });
  };

  const styles = {
    container: {
      maxWidth: '800px',
      margin: '0 auto',
      padding: '40px 20px',
      fontFamily: 'Arial, sans-serif'
    },
    title: {
      fontSize: '32px',
      fontWeight: 'bold',
      marginBottom: '30px',
      color: '#2c5530',
      textAlign: 'center'
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
      backgroundColor: '#f9f9f9',
      padding: '30px',
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    },
    label: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#333'
    },
    input: {
      padding: '10px',
      fontSize: '14px',
      border: '1px solid #ddd',
      borderRadius: '6px',
      outline: 'none'
    },
    select: {
      padding: '10px',
      fontSize: '14px',
      border: '1px solid #ddd',
      borderRadius: '6px',
      backgroundColor: 'white',
      cursor: 'pointer'
    },
    checkboxGroup: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
      gap: '12px',
      marginTop: '8px'
    },
    checkboxLabel: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '10px',
      backgroundColor: 'white',
      borderRadius: '6px',
      cursor: 'pointer',
      border: '1px solid #ddd',
      transition: 'all 0.2s'
    },
    checkboxLabelChecked: {
      backgroundColor: '#e8f5e9',
      borderColor: '#2c5530'
    },
    button: {
      padding: '14px 28px',
      fontSize: '16px',
      fontWeight: '600',
      color: 'white',
      backgroundColor: '#2c5530',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      transition: 'background-color 0.2s',
      marginTop: '10px'
    },
    buttonHover: {
      backgroundColor: '#1e3a22'
    },
    resultContainer: {
      marginTop: '30px',
      padding: '24px',
      backgroundColor: '#e8f5e9',
      borderRadius: '12px',
      border: '2px solid #2c5530'
    },
    resultTitle: {
      fontSize: '20px',
      fontWeight: 'bold',
      marginBottom: '16px',
      color: '#2c5530'
    },
    resultText: {
      fontSize: '15px',
      lineHeight: '1.6',
      color: '#333',
      marginBottom: '12px'
    },
    score: {
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#2c5530',
      marginBottom: '16px'
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Создайте персонализированную презентацию</h1>
      
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.formGroup}>
          <label style={styles.label} htmlFor="type">Тип аудитории</label>
          <select
            id="type"
            name="type"
            value={formData.type}
            onChange={handleChange}
            style={styles.select}
          >
            <option value="Коллектив">Коллектив</option>
            <option value="Индивидуальный клиент">Индивидуальный клиент</option>
          </select>
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label} htmlFor="age">Возраст</label>
          <select
            id="age"
            name="age"
            value={formData.age}
            onChange={handleChange}
            style={styles.select}
          >
            <option value="18-25">18-25</option>
            <option value="26-35">26-35</option>
            <option value="36-50">36-50</option>
            <option value="50+">50+</option>
          </select>
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label} htmlFor="gender">Пол</label>
          <select
            id="gender"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            style={styles.select}
          >
            <option value="Женский">Женский</option>
            <option value="Мужской">Мужской</option>
            <option value="Смешанный">Смешанный</option>
          </select>
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label} htmlFor="region">Регион</label>
          <input
            id="region"
            name="region"
            type="text"
            value={formData.region}
            onChange={handleChange}
            placeholder="Например: Москва"
            style={styles.input}
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label} htmlFor="partnerName">Имя партнёра</label>
          <input
            id="partnerName"
            name="partnerName"
            type="text"
            value={formData.partnerName}
            onChange={handleChange}
            placeholder="Ваше имя"
            style={styles.input}
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Боли аудитории</label>
          <div style={styles.checkboxGroup}>
            {PAIN_POINTS.map(pain => (
              <label
                key={pain.id}
                style={{
                  ...styles.checkboxLabel,
                  ...(formData.pains.includes(pain.id) ? styles.checkboxLabelChecked : {})
                }}
              >
                <input
                  type="checkbox"
                  checked={formData.pains.includes(pain.id)}
                  onChange={() => handlePainChange(pain.id)}
                />
                <span>{pain.label}</span>
              </label>
            ))}
          </div>
        </div>

        <button 
          type="submit" 
          style={styles.button}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = styles.buttonHover.backgroundColor}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = styles.button.backgroundColor}
        >
          Анализировать
        </button>
      </form>

      {showResult && analysisResult && (
        <div style={styles.resultContainer}>
          <h2 style={styles.resultTitle}>Рекомендуемая стратегия</h2>
          <div style={styles.score}>
            Оценка: {Math.round(analysisResult.score * 100)}%
          </div>
          <p style={styles.resultText}>
            <strong>Стратегия:</strong> {analysisResult.name}
          </p>
          <p style={styles.resultText}>
            {analysisResult.reasoning}
          </p>
          <button
            onClick={handleNavigateToGenerator}
            style={styles.button}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = styles.buttonHover.backgroundColor}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = styles.button.backgroundColor}
          >
            Перейти к генерации
          </button>
        </div>
      )}
    </div>
  );
}