import { useState } from 'react';

const Counter = () => {
  // Ініціалізація стану з початковим значенням 0
  const [count, setCount] = useState(0);

  // 1. Функція для збільшення (використовує функціональне оновлення)
  const increment = () => {
    setCount(prevCount => prevCount + 1);
  };

  // 2. Функція для зменшення (використовує функціональне оновлення)
  const decrement = () => {
    // Додаткова перевірка: можна запобігти зменшенню нижче 0, якщо потрібно
    setCount(prevCount => prevCount - 1);
  };

  // Рендер компонента з поточним значенням та двома кнопками
  return (
    <div>
      <h2>Лічильник React</h2>
      <p>Поточне значення: **{count}**</p>
      
      {/* Кнопка для ЗБІЛЬШЕННЯ */}
      <button onClick={increment}>➕ Збільшити</button>
      
      {/* Кнопка для ЗМЕНШЕННЯ */}
      <button onClick={decrement}>➖ Зменшити</button>
    </div>
  );
};

export default Counter;