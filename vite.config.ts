// Импорт функции конфигурации Vite
import { defineConfig } from 'vite';

// Импорт плагина для поддержки React (включает JSX, Fast Refresh и пр.)
import react from '@vitejs/plugin-react';

// Экспорт конфигурации Vite
export default defineConfig({
  // Подключаем плагины, которые будут использоваться Vite
  plugins: [
    // Плагин для React с дополнительной настройкой Babel
    react({
      babel: {
        // Подключаем Babel-плагин для styled-components:
        // - улучшает читаемость имен классов
        // - позволяет использовать server-side rendering
        // - поддерживает расширенные возможности styled-components
        plugins: ['babel-plugin-styled-components'],
      },
    }),
  ],

  // Настройки для модульного резолва (импортов)
  resolve: {
    alias: {
      // Создаём алиас '@' для пути '/src'
      // Это позволяет импортировать файлы из src вот так:
      // import MyComponent from '@/components/MyComponent'
      '@': '/src',
    },
  },
});
