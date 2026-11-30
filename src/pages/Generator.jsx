import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PAIN_POINTS } from '../data/painPoints';

const TABS = [
  { id: 'script', label: 'Скрипт выступления' },
  { id: 'post', label: 'Пост для соцсетей' },
  { id: 'avatar', label: 'Промпт для AI-аватара' },
];

const STORAGE_KEY = 'greenleaf-history';

export default function Generator() {
  const location = useLocation();
  const navigate = useNavigate();

  const profile = location.state?.profile || {};
  const analysis = location.state?.analysis || {};

  const [activeTab, setActiveTab] = useState('script');
  const [generatedText, setGeneratedText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');

  const painLabels = (profile.pains || [])
    .map((id) => PAIN_POINTS.find((p) => p.id === id)?.label)
    .filter(Boolean);

  const painsText = painLabels.length
    ? painLabels.join(', ')
    : 'общие потребности аудитории';

  const strategyName = analysis.name || 'Гибридная стратегия';
  const partnerName = profile.partnerName || 'партнёр Greenleaf';
  const region = profile.region || 'вашем регионе';
  const audienceType = profile.type || 'Индивидуальный клиент';
  const age = profile.age || '26-35';
  const gender = profile.gender || 'Смешанный';

  const generateScript = () => {
    return `Добрый день, уважаемые слушатели!

Меня зовут ${partnerName}, и я представляю компанию Greenleaf — экологичный бренд, который уже более 25 лет помогает людям по всему миру заботиться о здоровье и строить успешный бизнес.

Сегодня я хочу поговорить с вами о том, что действительно важно. Я понимаю, что вы сталкиваетесь с такими вызовами, как ${painsText}. И это абсолютно нормально — ведь мы живём в мире, где эти проблемы касаются почти каждого.

Именно поэтому я выбрал(а) стратегию «${strategyName}». Она идеально подходит для ${audienceType.toLowerCase()} в возрасте ${age} лет в ${region}.

Что предлагает Greenleaf?
• Натуральные продукты для здоровья и красоты: линейки Sealuxe и Carich
• Безопасную бытовую химию и эко-салфетки
• Возможность построить собственный бизнес с финансовой свободой

Наша миссия — не просто продавать продукты. Мы создаём экосистему, где забота о себе становится источником дохода.

Готов(а) ответить на ваши вопросы и рассказать подробнее, как именно мы можем решить ваши задачи. Давайте начнём!`;
  };

  const generatePost = () => {
    const emojis = ['🌿', '✨', '💚', '🌱', '💫'];
    const randomEmojis = emojis.sort(() => Math.random() - 0.5).slice(0, 3).join(' ');

    return `${randomEmojis}

Знакомо ли вам чувство, когда хочется изменить что-то в жизни, но не знаешь, с чего начать?

${painsText.split(', ').map((pain) => `→ ${pain}`).join('\n')}

Я тоже через это прошёл(ла). И нашёл(ла) решение — Greenleaf 🌿

Это не просто бренд. Это целая философия:
✅ Натуральная косметика Sealuxe и Carich
✅ Экологичные средства для дома и семьи
✅ Реальная возможность построить бизнес мечты

Стратегия «${strategyName}» — это мой путь к тому, чтобы помогать людям именно с такими запросами. И знаете что? Это работает 💚

Если вы из ${region} и вам близки эти ценности — напишите мне. Расскажу, как начать.

#Greenleaf #ЭкоПродукты #ЗдоровыйОбразЖизни #БизнесМечты #ПриродаВКаждомДне`;
  };

  const generateAvatarPrompt = () => {
    const genderDesc = gender === 'Женский' ? 'женщина' : gender === 'Мужской' ? 'мужчина' : 'человек нейтральной внешности';
    const ageDesc = age === '18-25' ? '22 лет' : age === '26-35' ? '30 лет' : age === '36-50' ? '42 лет' : '55 лет';

    return `# ПРОМПТ ДЛЯ AI-АВАТАРА

## Персонаж:
- Внешность: ${genderDesc}, возраст ${ageDesc}, дружелюбное открытое выражение лица
- Стиль одежды: деловой casual с эко-элементами (натуральные ткани, зелёные/бежевые тона)
- Фон: светлый интерьер с живыми растениями, натуральное дерево, мягкий естественный свет
- Атмосфера: профессиональная, но тёплая и доверительная

## Сценарий выступления (60-90 секунд):

[ВСТУПЛЕНИЕ — 10 сек]
Аватар улыбается, смотрит в камеру:
"Здравствуйте! Меня зовут ${partnerName}, и я рад(а) приветствовать вас."

[ОСНОВНАЯ ЧАСТЬ — 50 сек]
Говорит уверенно, с паузами для акцентов:
"Сегодня я хочу поговорить о том, что волнует многих: ${painsText.toLowerCase()}. 

Компания Greenleaf уже более 25 лет помогает людям решать эти задачи через натуральные продукты и возможность построить собственный бизнес.

Моя стратегия «${strategyName}» создана специально для ${audienceType.toLowerCase()} в ${region}. Она сочетает заботу о здоровье с реальными возможностями для роста."

[ПРИЗЫВ К ДЕЙСТВИЮ — 20 сек]
Аватар делает жест приглашения:
"Если вы узнали себя в этих словах — напишите мне. Я расскажу, как Greenleaf может помочь именно вам. Давайте начнём этот путь вместе!"

## Технические параметры:
- Язык: русский
- Тон голоса: дружелюбный, уверенный, искренний
- Темп речи: средний, с естественными паузами
- Длительность: 60-90 секунд
- Формат: вертикальное видео (9:16) для соцсетей

## Ключевые акценты:
- Упомянуть бренды Sealuxe и Carich
- Подчеркнуть экологичность и натуральность
- Сделать акцент на финансовой свободе через бизнес
- Закончить чётким призывом к действию`;
  };

  const saveToHistory = (type, text) => {
    const historyItem = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      type,
      strategy: strategyName,
      text
    };

    const existingHistory = localStorage.getItem(STORAGE_KEY);
    let history = [];
    
    if (existingHistory) {
      try {
        history = JSON.parse(existingHistory);
      } catch (err) {
        console.error('Ошибка чтения истории:', err);
      }
    }

    history.unshift(historyItem);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setCopyStatus('');

    setTimeout(() => {
      let text = '';
      switch (activeTab) {
        case 'script':
          text = generateScript();
          break;
        case 'post':
          text = generatePost();
          break;
        case 'avatar':
          text = generateAvatarPrompt();
          break;
        default:
          text = '';
      }
      setGeneratedText(text);
      saveToHistory(activeTab, text);
      setIsGenerating(false);
    }, 500);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedText);
      setCopyStatus('Скопировано!');
      setTimeout(() => setCopyStatus(''), 2000);
    } catch (err) {
      setCopyStatus('Ошибка копирования');
      setTimeout(() => setCopyStatus(''), 2000);
    }
  };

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
      marginBottom: '30px'
    },
    title: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#2c5530',
      marginBottom: '16px'
    },
    strategyInfo: {
      backgroundColor: '#e8f5e9',
      padding: '20px',
      borderRadius: '8px',
      border: '2px solid #2c5530',
      marginBottom: '24px'
    },
    strategyTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#2c5530',
      marginBottom: '8px'
    },
    strategyText: {
      fontSize: '14px',
      color: '#555',
      lineHeight: '1.5'
    },
    tabs: {
      display: 'flex',
      gap: '8px',
      marginBottom: '24px',
      borderBottom: '2px solid #ddd',
      paddingBottom: '8px'
    },
    tab: {
      padding: '12px 20px',
      fontSize: '14px',
      fontWeight: '600',
      color: '#666',
      backgroundColor: 'transparent',
      border: 'none',
      borderBottom: '3px solid transparent',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    tabActive: {
      color: '#2c5530',
      borderBottomColor: '#2c5530'
    },
    contentArea: {
      backgroundColor: '#f9f9f9',
      padding: '24px',
      borderRadius: '8px',
      minHeight: '400px',
      marginBottom: '24px',
      border: '1px solid #ddd'
    },
    textArea: {
      width: '100%',
      minHeight: '350px',
      padding: '16px',
      fontSize: '14px',
      lineHeight: '1.6',
      fontFamily: 'inherit',
      backgroundColor: 'white',
      border: '1px solid #ddd',
      borderRadius: '6px',
      resize: 'vertical',
      whiteSpace: 'pre-wrap'
    },
    placeholder: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '350px',
      color: '#999',
      fontSize: '16px'
    },
    buttons: {
      display: 'flex',
      gap: '12px',
      flexWrap: 'wrap'
    },
    button: {
      padding: '12px 24px',
      fontSize: '14px',
      fontWeight: '600',
      color: 'white',
      backgroundColor: '#2c5530',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      transition: 'background-color 0.2s'
    },
    buttonSecondary: {
      backgroundColor: '#666'
    },
    copyStatus: {
      fontSize: '14px',
      color: '#2c5530',
      fontWeight: '600',
      marginLeft: '12px'
    },
    loading: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '350px',
      fontSize: '16px',
      color: '#2c5530'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Генератор контента</h1>
        
        <div style={styles.strategyInfo}>
          <div style={styles.strategyTitle}>Выбранная стратегия: {strategyName}</div>
          <div style={styles.strategyText}>
            Аудитория: {audienceType}, возраст {age}, пол: {gender}, регион: {region}
          </div>
          <div style={styles.strategyText}>
            Боли: {painsText}
          </div>
        </div>
      </div>

      <div style={styles.tabs}>
        {TABS.map(tab => (
          <button
            key={tab.id}
            style={{
              ...styles.tab,
              ...(activeTab === tab.id ? styles.tabActive : {})
            }}
            onClick={() => {
              setActiveTab(tab.id);
              setGeneratedText('');
              setCopyStatus('');
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div style={styles.contentArea}>
        {isGenerating ? (
          <div style={styles.loading}>Генерация текста...</div>
        ) : generatedText ? (
          <textarea
            style={styles.textArea}
            value={generatedText}
            onChange={(e) => setGeneratedText(e.target.value)}
            readOnly
          />
        ) : (
          <div style={styles.placeholder}>
            Нажмите "Сгенерировать" для создания текста
          </div>
        )}
      </div>

      <div style={styles.buttons}>
        <button
          style={styles.button}
          onClick={handleGenerate}
          disabled={isGenerating}
        >
          {isGenerating ? 'Генерация...' : 'Сгенерировать'}
        </button>
        
        <button
          style={{
            ...styles.button,
            ...(!generatedText ? { opacity: 0.5, cursor: 'not-allowed' } : {})
          }}
          onClick={handleCopy}
          disabled={!generatedText}
        >
          Копировать
        </button>
        
        <button
          style={{
            ...styles.button,
            ...styles.buttonSecondary
          }}
          onClick={handleBack}
        >
          Назад
        </button>

        {copyStatus && (
          <span style={styles.copyStatus}>{copyStatus}</span>
        )}
      </div>
    </div>
  );
}