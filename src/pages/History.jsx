import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const STORAGE_KEY = 'greenleaf-history';

const TYPE_LABELS = {
  script: 'Скрипт выступления',
  post: 'Пост для соцсетей',
  avatar: 'Промпт для AI-аватара'
};

export default function History() {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);

  // Загрузка истории из localStorage при монтировании
  useEffect(() => {
    const savedHistory = localStorage.getItem(STORAGE_KEY);
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory);
        setHistory(Array.isArray(parsed) ? parsed : []);
      } catch (err) {
        console.error('Ошибка чтения истории:', err);
        setHistory([]);
      }
    }
  }, []);

  // Форматирование даты
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Удаление одной записи
  const handleDelete = (id) => {
    const updated = history.filter(item => item.id !== id);
    setHistory(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  // Очистка всей истории
  const handleClearAll = () => {
    if (window.confirm('Вы уверены, что хотите удалить всю историю?')) {
      setHistory([]);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  // Возврат на главную
  const handleBack = () => {
    navigate('/');
  };

  const styles = {
    container: {
      maxWidth: '900px',
      margin: '0 auto',
      padding: '40px 20px',
      fontFamily: 'Arial, sans-serif'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '30px',
      flexWrap: 'wrap',
      gap: '16px'
    },
    title: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#2c5530',
      margin: 0
    },
    buttons: {
      display: 'flex',
      gap: '12px',
      flexWrap: 'wrap'
    },
    button: {
      padding: '10px 20px',
      fontSize: '14px',
      fontWeight: '600',
      color: 'white',
      backgroundColor: '#2c5530',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      transition: 'background-color 0.2s'
    },
    buttonDanger: {
      backgroundColor: '#d32f2f'
    },
    buttonSecondary: {
      backgroundColor: '#666'
    },
    emptyState: {
      textAlign: 'center',
      padding: '60px 20px',
      backgroundColor: '#f9f9f9',
      borderRadius: '12px',
      border: '2px dashed #ddd'
    },
    emptyText: {
      fontSize: '18px',
      color: '#999',
      marginBottom: '20px'
    },
    list: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    },
    card: {
      backgroundColor: 'white',
      padding: '20px',
      borderRadius: '8px',
      border: '1px solid #ddd',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
      transition: 'box-shadow 0.2s'
    },
    cardHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '12px',
      gap: '12px'
    },
    cardInfo: {
      flex: 1
    },
    cardDate: {
      fontSize: '13px',
      color: '#999',
      marginBottom: '6px'
    },
    cardType: {
      display: 'inline-block',
      fontSize: '12px',
      fontWeight: '600',
      color: 'white',
      backgroundColor: '#2c5530',
      padding: '4px 10px',
      borderRadius: '12px',
      marginBottom: '8px'
    },
    cardStrategy: {
      fontSize: '16px',
      fontWeight: 'bold',
      color: '#2c5530',
      marginBottom: '8px'
    },
    cardPreview: {
      fontSize: '14px',
      color: '#666',
      lineHeight: '1.5',
      marginBottom: '12px',
      fontStyle: 'italic'
    },
    deleteButton: {
      padding: '8px 16px',
      fontSize: '13px',
      fontWeight: '600',
      color: '#d32f2f',
      backgroundColor: 'transparent',
      border: '1px solid #d32f2f',
      borderRadius: '6px',
      cursor: 'pointer',
      transition: 'all 0.2s',
      whiteSpace: 'nowrap'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>История генераций</h1>
        <div style={styles.buttons}>
          <button
            style={{
              ...styles.button,
              ...styles.buttonSecondary
            }}
            onClick={handleBack}
          >
            На главную
          </button>
          {history.length > 0 && (
            <button
              style={{
                ...styles.button,
                ...styles.buttonDanger
              }}
              onClick={handleClearAll}
            >
              Очистить всю историю
            </button>
          )}
        </div>
      </div>

      {history.length === 0 ? (
        <div style={styles.emptyState}>
          <div style={styles.emptyText}>История пуста</div>
          <button
            style={styles.button}
            onClick={handleBack}
          >
            Создать первую генерацию
          </button>
        </div>
      ) : (
        <div style={styles.list}>
          {history.map(item => (
            <div key={item.id} style={styles.card}>
              <div style={styles.cardHeader}>
                <div style={styles.cardInfo}>
                  <div style={styles.cardDate}>
                    {formatDate(item.date)}
                  </div>
                  <div style={styles.cardType}>
                    {TYPE_LABELS[item.type] || item.type}
                  </div>
                  <div style={styles.cardStrategy}>
                    {item.strategy}
                  </div>
                  <div style={styles.cardPreview}>
                    "{item.text.substring(0, 50)}..."
                  </div>
                </div>
                <button
                  style={styles.deleteButton}
                  onClick={() => handleDelete(item.id)}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = '#d32f2f';
                    e.currentTarget.style.color = 'white';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = '#d32f2f';
                  }}
                >
                  Удалить
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}