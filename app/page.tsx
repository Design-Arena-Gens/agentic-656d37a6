'use client';

import { useState } from 'react';

const learningContent = {
  alphabet: {
    title: "Алфавит (The Alphabet)",
    content: [
      { letter: "Aa", pronunciation: "[эй]", example: "Apple [эпл] - яблоко" },
      { letter: "Bb", pronunciation: "[би]", example: "Building [билдинг] - здание" },
      { letter: "Cc", pronunciation: "[си]", example: "Construction [констракшн] - строительство" },
      { letter: "Dd", pronunciation: "[ди]", example: "Door [дор] - дверь" },
      { letter: "Ee", pronunciation: "[и]", example: "Engineer [энджинир] - инженер" },
      { letter: "Ff", pronunciation: "[эф]", example: "Factory [фэктори] - фабрика" },
      { letter: "Gg", pronunciation: "[джи]", example: "Gloves [главз] - перчатки" },
      { letter: "Hh", pronunciation: "[эйч]", example: "Hammer [хэмэр] - молоток" },
      { letter: "Ii", pronunciation: "[ай]", example: "Inside [инсайд] - внутри" },
      { letter: "Jj", pronunciation: "[джей]", example: "Job [джоб] - работа" },
      { letter: "Kk", pronunciation: "[кей]", example: "Knee [ни] - колено" },
      { letter: "Ll", pronunciation: "[эл]", example: "Ladder [лэдэр] - лестница" },
      { letter: "Mm", pronunciation: "[эм]", example: "Material [матириэл] - материал" },
      { letter: "Nn", pronunciation: "[эн]", example: "Nails [нэйлз] - гвозди" },
      { letter: "Oo", pronunciation: "[оу]", example: "Office [офис] - офис" },
      { letter: "Pp", pronunciation: "[пи]", example: "Paint [пэйнт] - краска" },
      { letter: "Qq", pronunciation: "[кью]", example: "Quality [кволити] - качество" },
      { letter: "Rr", pronunciation: "[ар]", example: "Roof [руф] - крыша" },
      { letter: "Ss", pronunciation: "[эс]", example: "Safety [сэйфти] - безопасность" },
      { letter: "Tt", pronunciation: "[ти]", example: "Tools [тулз] - инструменты" },
      { letter: "Uu", pronunciation: "[ю]", example: "Uniform [юниформ] - униформа" },
      { letter: "Vv", pronunciation: "[ви]", example: "Warehouse [вэахаус] - склад" },
      { letter: "Ww", pronunciation: "[дабл-ю]", example: "Work [уёрк] - работа" },
      { letter: "Xx", pronunciation: "[экс]", example: "Exit [эксит] - выход" },
      { letter: "Yy", pronunciation: "[уай]", example: "Year [йир] - год" },
      { letter: "Zz", pronunciation: "[зэд/зи]", example: "Zone [зоун] - зона" }
    ]
  },

  pronunciation: {
    title: "Правила чтения",
    rules: [
      { rule: "TH", sound: "[з] или [θ]", examples: "this [зис] - это, thing [синг] - вещь" },
      { rule: "CH", sound: "[ч]", examples: "chair [чэа] - стул, check [чек] - проверить" },
      { rule: "SH", sound: "[ш]", examples: "shift [шифт] - смена, shop [шоп] - магазин" },
      { rule: "PH", sound: "[ф]", examples: "phone [фоун] - телефон" },
      { rule: "WH", sound: "[у]", examples: "where [уэа] - где, what [уот] - что" },
      { rule: "EE/EA", sound: "[и:]", examples: "see [си:] - видеть, read [ри:д] - читать" },
      { rule: "OO", sound: "[у:]", examples: "tool [ту:л] - инструмент, room [ру:м] - комната" },
      { rule: "AI/AY", sound: "[эй]", examples: "day [дэй] - день, paint [пэйнт] - красить" },
      { rule: "OW/OU", sound: "[ау]", examples: "now [нау] - сейчас, out [аут] - вне" },
      { rule: "ER/IR/UR", sound: "[ё:]", examples: "worker [уё:кэ] - рабочий, first [фё:ст] - первый" }
    ]
  },

  grammar: {
    title: "Основная грамматика",
    topics: [
      {
        topic: "Present Simple (Настоящее простое)",
        explanation: "Для обычных действий, фактов",
        examples: [
          "I work at a warehouse. - Я работаю на складе.",
          "He builds houses. - Он строит дома.",
          "We start at 8 AM. - Мы начинаем в 8 утра."
        ]
      },
      {
        topic: "Present Continuous (Настоящее длительное)",
        explanation: "Для действий, происходящих сейчас",
        examples: [
          "I am working now. - Я работаю сейчас.",
          "They are loading the truck. - Они грузят грузовик.",
          "He is wearing safety gear. - Он носит защитное снаряжение."
        ]
      },
      {
        topic: "Past Simple (Прошедшее простое)",
        explanation: "Для завершённых действий в прошлом",
        examples: [
          "I worked yesterday. - Я работал вчера.",
          "We finished the project. - Мы закончили проект.",
          "He arrived at 7 AM. - Он прибыл в 7 утра."
        ]
      },
      {
        topic: "Future Simple (Будущее простое)",
        explanation: "Для будущих действий",
        examples: [
          "I will start tomorrow. - Я начну завтра.",
          "We will build a new warehouse. - Мы построим новый склад.",
          "They will finish next week. - Они закончат на следующей неделе."
        ]
      },
      {
        topic: "Modal Verbs (Модальные глаголы)",
        explanation: "can (могу), must (должен), should (следует)",
        examples: [
          "You must wear a helmet. - Вы должны носить каску.",
          "I can drive a forklift. - Я могу водить погрузчик.",
          "We should check the materials. - Нам следует проверить материалы."
        ]
      }
    ]
  },

  vocabulary: {
    title: "20 важнейших слов для работы",
    words: [
      { en: "Safety", ru: "Безопасность", pronunciation: "[сэйфти]" },
      { en: "Warehouse", ru: "Склад", pronunciation: "[вэахаус]" },
      { en: "Construction", ru: "Строительство", pronunciation: "[констракшн]" },
      { en: "Tools", ru: "Инструменты", pronunciation: "[ту:лз]" },
      { en: "Materials", ru: "Материалы", pronunciation: "[матириэлз]" },
      { en: "Supervisor", ru: "Руководитель", pronunciation: "[супэвайзэ]" },
      { en: "Shift", ru: "Смена", pronunciation: "[шифт]" },
      { en: "Break", ru: "Перерыв", pronunciation: "[брэйк]" },
      { en: "Schedule", ru: "Расписание", pronunciation: "[шедьюл]" },
      { en: "Equipment", ru: "Оборудование", pronunciation: "[иквипмэнт]" },
      { en: "Forklift", ru: "Погрузчик", pronunciation: "[фо:клифт]" },
      { en: "Load/Unload", ru: "Загрузить/Разгрузить", pronunciation: "[лоуд/анлоуд]" },
      { en: "Delivery", ru: "Доставка", pronunciation: "[диливэри]" },
      { en: "Inventory", ru: "Инвентарь/Опись", pronunciation: "[инвэнтори]" },
      { en: "Package", ru: "Упаковка", pronunciation: "[пэкидж]" },
      { en: "Pallet", ru: "Поддон", pronunciation: "[пэлит]" },
      { en: "Helmet", ru: "Каска", pronunciation: "[хелмит]" },
      { en: "Gloves", ru: "Перчатки", pronunciation: "[главз]" },
      { en: "Urgent", ru: "Срочно", pronunciation: "[ё:джент]" },
      { en: "Complete", ru: "Завершить", pronunciation: "[кэмпли:т]" }
    ]
  },

  phrases: {
    title: "10 необходимых фраз",
    phrases: [
      { en: "Good morning! I'm here for work.", ru: "Доброе утро! Я пришёл на работу.", pronunciation: "[Гуд мо:нинг! Айм хиэ фо уё:к]" },
      { en: "Where should I start?", ru: "Где мне начать?", pronunciation: "[Уэа шуд ай ста:т?]" },
      { en: "Can you show me, please?", ru: "Можете показать мне, пожалуйста?", pronunciation: "[Кэн ю шоу ми, пли:з?]" },
      { en: "I need help with this.", ru: "Мне нужна помощь с этим.", pronunciation: "[Ай ни:д хелп уиз зис]" },
      { en: "What time is the break?", ru: "Во сколько перерыв?", pronunciation: "[Уот тайм из зэ брэйк?]" },
      { en: "Is this correct?", ru: "Это правильно?", pronunciation: "[Из зис корект?]" },
      { en: "I don't understand.", ru: "Я не понимаю.", pronunciation: "[Ай донт андэстэнд]" },
      { en: "Could you repeat that?", ru: "Не могли бы вы повторить?", pronunciation: "[Куд ю рипи:т зэт?]" },
      { en: "The work is finished.", ru: "Работа закончена.", pronunciation: "[Зэ уё:к из финишт]" },
      { en: "See you tomorrow!", ru: "Увидимся завтра!", pronunciation: "[Си: ю тумороу!]" }
    ]
  },

  studyPlan: {
    title: "План обучения (3 месяца до B2)",
    months: [
      {
        month: "Месяц 1: Основы (A1-A2)",
        weeks: [
          "Неделя 1-2: Алфавит, произношение, базовая грамматика (Present Simple)",
          "Неделя 3-4: 100 основных слов, простые фразы, Present Continuous"
        ],
        practice: "Практика: 30 мин/день слушание, 30 мин говорение"
      },
      {
        month: "Месяц 2: Средний уровень (A2-B1)",
        weeks: [
          "Неделя 5-6: Past Simple, Future Simple, 200+ новых слов",
          "Неделя 7-8: Рабочая лексика, диалоги на работе, условные предложения"
        ],
        practice: "Практика: 1 час/день + общение с носителями онлайн"
      },
      {
        month: "Месяц 3: Продвинутый (B1-B2)",
        weeks: [
          "Неделя 9-10: Present Perfect, сложные времена, деловой английский",
          "Неделя 11-12: Интенсивная практика, собеседования, специализированная лексика"
        ],
        practice: "Практика: 2 часа/день активного использования"
      }
    ]
  }
};

export default function Home() {
  const [activeSection, setActiveSection] = useState('alphabet');

  const generatePDF = async () => {
    const { jsPDF } = await import('jspdf');
    const doc = new jsPDF();

    let yPos = 20;
    const lineHeight = 7;
    const pageHeight = 280;

    const checkNewPage = () => {
      if (yPos > pageHeight) {
        doc.addPage();
        yPos = 20;
      }
    };

    const addText = (text: string, fontSize = 12, isBold = false) => {
      doc.setFontSize(fontSize);
      if (isBold) {
        doc.setFont('helvetica', 'bold');
      } else {
        doc.setFont('helvetica', 'normal');
      }

      const lines = doc.splitTextToSize(text, 170);
      lines.forEach((line: string) => {
        checkNewPage();
        doc.text(line, 20, yPos);
        yPos += lineHeight;
      });
    };

    // Title
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('English for Work in UK', 105, yPos, { align: 'center' });
    yPos += 10;
    doc.setFontSize(14);
    doc.text('3-Month Plan to B2 Level', 105, yPos, { align: 'center' });
    yPos += 15;

    // Alphabet
    addText('ALPHABET', 16, true);
    yPos += 3;
    learningContent.alphabet.content.forEach(item => {
      addText(`${item.letter} ${item.pronunciation} - ${item.example}`, 10);
    });
    yPos += 5;

    // Pronunciation Rules
    checkNewPage();
    addText('PRONUNCIATION RULES', 16, true);
    yPos += 3;
    learningContent.pronunciation.rules.forEach(rule => {
      addText(`${rule.rule} = ${rule.sound}: ${rule.examples}`, 10);
    });
    yPos += 5;

    // Grammar
    checkNewPage();
    addText('GRAMMAR BASICS', 16, true);
    yPos += 3;
    learningContent.grammar.topics.forEach(topic => {
      addText(topic.topic, 12, true);
      addText(topic.explanation, 10);
      topic.examples.forEach(ex => {
        addText(`  - ${ex}`, 9);
      });
      yPos += 2;
    });

    // Vocabulary
    checkNewPage();
    addText('20 ESSENTIAL WORDS', 16, true);
    yPos += 3;
    learningContent.vocabulary.words.forEach(word => {
      addText(`${word.en} ${word.pronunciation} - ${word.ru}`, 10);
    });
    yPos += 5;

    // Phrases
    checkNewPage();
    addText('10 ESSENTIAL PHRASES', 16, true);
    yPos += 3;
    learningContent.phrases.phrases.forEach(phrase => {
      addText(`${phrase.en}`, 11, true);
      addText(`${phrase.ru}`, 10);
      addText(`${phrase.pronunciation}`, 9);
      yPos += 2;
    });

    // Study Plan
    checkNewPage();
    addText('3-MONTH STUDY PLAN', 16, true);
    yPos += 3;
    learningContent.studyPlan.months.forEach(monthData => {
      addText(monthData.month, 13, true);
      monthData.weeks.forEach(week => {
        addText(week, 10);
      });
      addText(`Practice: ${monthData.practice}`, 10);
      yPos += 3;
    });

    doc.save('English-Learning-Guide-3-Months.pdf');
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px'
    },
    header: {
      textAlign: 'center' as const,
      color: 'white',
      marginBottom: '30px'
    },
    title: {
      fontSize: '2.5rem',
      margin: '0 0 10px 0',
      textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
    },
    subtitle: {
      fontSize: '1.2rem',
      margin: 0
    },
    mainCard: {
      maxWidth: '1200px',
      margin: '0 auto',
      backgroundColor: 'white',
      borderRadius: '15px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
      overflow: 'hidden'
    },
    nav: {
      display: 'flex',
      flexWrap: 'wrap' as const,
      gap: '10px',
      padding: '20px',
      backgroundColor: '#f8f9fa',
      borderBottom: '2px solid #e0e0e0'
    },
    navButton: (isActive: boolean) => ({
      padding: '12px 24px',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '16px',
      fontWeight: '600',
      transition: 'all 0.3s',
      backgroundColor: isActive ? '#667eea' : 'white',
      color: isActive ? 'white' : '#333',
      boxShadow: isActive ? '0 4px 12px rgba(102,126,234,0.4)' : '0 2px 8px rgba(0,0,0,0.1)'
    }),
    pdfButton: {
      padding: '15px 30px',
      backgroundColor: '#28a745',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '18px',
      fontWeight: 'bold',
      cursor: 'pointer',
      marginLeft: 'auto',
      boxShadow: '0 4px 12px rgba(40,167,69,0.4)',
      transition: 'all 0.3s'
    },
    content: {
      padding: '30px',
      minHeight: '500px'
    },
    sectionTitle: {
      fontSize: '2rem',
      color: '#667eea',
      marginBottom: '20px',
      borderBottom: '3px solid #667eea',
      paddingBottom: '10px'
    },
    item: {
      marginBottom: '15px',
      padding: '15px',
      backgroundColor: '#f8f9fa',
      borderRadius: '8px',
      borderLeft: '4px solid #667eea'
    },
    letter: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#667eea',
      marginRight: '10px'
    },
    word: {
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#333'
    },
    translation: {
      fontSize: '16px',
      color: '#666',
      marginTop: '5px'
    }
  };

  const renderContent = () => {
    switch(activeSection) {
      case 'alphabet':
        return (
          <div>
            <h2 style={styles.sectionTitle}>{learningContent.alphabet.title}</h2>
            {learningContent.alphabet.content.map((item, idx) => (
              <div key={idx} style={styles.item}>
                <span style={styles.letter}>{item.letter}</span>
                <span>{item.pronunciation}</span>
                <div style={styles.translation}>{item.example}</div>
              </div>
            ))}
          </div>
        );

      case 'pronunciation':
        return (
          <div>
            <h2 style={styles.sectionTitle}>{learningContent.pronunciation.title}</h2>
            {learningContent.pronunciation.rules.map((rule, idx) => (
              <div key={idx} style={styles.item}>
                <div style={styles.word}>{rule.rule} = {rule.sound}</div>
                <div style={styles.translation}>{rule.examples}</div>
              </div>
            ))}
          </div>
        );

      case 'grammar':
        return (
          <div>
            <h2 style={styles.sectionTitle}>{learningContent.grammar.title}</h2>
            {learningContent.grammar.topics.map((topic, idx) => (
              <div key={idx} style={{...styles.item, marginBottom: '25px'}}>
                <div style={styles.word}>{topic.topic}</div>
                <div style={{...styles.translation, marginTop: '8px', fontStyle: 'italic'}}>
                  {topic.explanation}
                </div>
                {topic.examples.map((ex, i) => (
                  <div key={i} style={{...styles.translation, marginTop: '5px', paddingLeft: '15px'}}>
                    • {ex}
                  </div>
                ))}
              </div>
            ))}
          </div>
        );

      case 'vocabulary':
        return (
          <div>
            <h2 style={styles.sectionTitle}>{learningContent.vocabulary.title}</h2>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '15px'}}>
              {learningContent.vocabulary.words.map((word, idx) => (
                <div key={idx} style={styles.item}>
                  <div style={styles.word}>{word.en} {word.pronunciation}</div>
                  <div style={styles.translation}>{word.ru}</div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'phrases':
        return (
          <div>
            <h2 style={styles.sectionTitle}>{learningContent.phrases.title}</h2>
            {learningContent.phrases.phrases.map((phrase, idx) => (
              <div key={idx} style={{...styles.item, marginBottom: '20px'}}>
                <div style={styles.word}>{phrase.en}</div>
                <div style={styles.translation}>{phrase.ru}</div>
                <div style={{...styles.translation, fontSize: '14px', fontStyle: 'italic'}}>
                  {phrase.pronunciation}
                </div>
              </div>
            ))}
          </div>
        );

      case 'plan':
        return (
          <div>
            <h2 style={styles.sectionTitle}>{learningContent.studyPlan.title}</h2>
            {learningContent.studyPlan.months.map((month, idx) => (
              <div key={idx} style={{...styles.item, marginBottom: '25px'}}>
                <div style={{...styles.word, fontSize: '20px', marginBottom: '10px'}}>
                  {month.month}
                </div>
                {month.weeks.map((week, i) => (
                  <div key={i} style={{...styles.translation, marginTop: '8px'}}>
                    • {week}
                  </div>
                ))}
                <div style={{...styles.translation, marginTop: '12px', fontWeight: 'bold', color: '#667eea'}}>
                  {month.practice}
                </div>
              </div>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>🇬🇧 Английский для работы в UK</h1>
        <p style={styles.subtitle}>За 3 месяца от начального до уровня B2</p>
        <p style={styles.subtitle}>Строительство • Склад • Производство</p>
      </div>

      <div style={styles.mainCard}>
        <div style={styles.nav}>
          <button
            style={styles.navButton(activeSection === 'alphabet')}
            onClick={() => setActiveSection('alphabet')}
          >
            📚 Алфавит
          </button>
          <button
            style={styles.navButton(activeSection === 'pronunciation')}
            onClick={() => setActiveSection('pronunciation')}
          >
            🗣️ Произношение
          </button>
          <button
            style={styles.navButton(activeSection === 'grammar')}
            onClick={() => setActiveSection('grammar')}
          >
            📖 Грамматика
          </button>
          <button
            style={styles.navButton(activeSection === 'vocabulary')}
            onClick={() => setActiveSection('vocabulary')}
          >
            📝 20 слов
          </button>
          <button
            style={styles.navButton(activeSection === 'phrases')}
            onClick={() => setActiveSection('phrases')}
          >
            💬 10 фраз
          </button>
          <button
            style={styles.navButton(activeSection === 'plan')}
            onClick={() => setActiveSection('plan')}
          >
            📅 План 3 месяца
          </button>
          <button
            style={styles.pdfButton}
            onClick={generatePDF}
          >
            📥 Скачать PDF
          </button>
        </div>

        <div style={styles.content}>
          {renderContent()}
        </div>
      </div>
    </div>
  );
}
