import { Task, Expense, WeatherData } from '@/types/dashboard';

const STORAGE_KEYS = {
  TASKS: 'lifeboard_tasks',
  EXPENSES: 'lifeboard_expenses',
  THEME: 'lifeboard_theme',
  COLOR_THEME: 'lifeboard_color_theme',
  WEATHER_LOCATION: 'lifeboard_weather_location',
};

export const storage = {
  // Tasks
  getTasks: (): Task[] => {
    const data = localStorage.getItem(STORAGE_KEYS.TASKS);
    return data ? JSON.parse(data) : [];
  },
  saveTasks: (tasks: Task[]) => {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  },

  // Expenses
  getExpenses: (): Expense[] => {
    const data = localStorage.getItem(STORAGE_KEYS.EXPENSES);
    return data ? JSON.parse(data) : [];
  },
  saveExpenses: (expenses: Expense[]) => {
    localStorage.setItem(STORAGE_KEYS.EXPENSES, JSON.stringify(expenses));
  },

  // Theme
  getTheme: (): 'light' | 'dark' => {
    return (localStorage.getItem(STORAGE_KEYS.THEME) as 'light' | 'dark') || 'light';
  },
  saveTheme: (theme: 'light' | 'dark') => {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  },

  // Color Theme
  getColorTheme: (): string => {
    return localStorage.getItem(STORAGE_KEYS.COLOR_THEME) || 'blue';
  },
  saveColorTheme: (theme: string) => {
    localStorage.setItem(STORAGE_KEYS.COLOR_THEME, theme);
  },

  // Weather Location
  getWeatherLocation: (): string => {
    return localStorage.getItem(STORAGE_KEYS.WEATHER_LOCATION) || 'London';
  },
  saveWeatherLocation: (location: string) => {
    localStorage.setItem(STORAGE_KEYS.WEATHER_LOCATION, location);
  },

  // Export all data
  exportData: () => {
    const data = {
      tasks: storage.getTasks(),
      expenses: storage.getExpenses(),
      theme: storage.getTheme(),
      colorTheme: storage.getColorTheme(),
      weatherLocation: storage.getWeatherLocation(),
    };
    return JSON.stringify(data, null, 2);
  },

  // Import data
  importData: (jsonString: string) => {
    try {
      const data = JSON.parse(jsonString);
      if (data.tasks) storage.saveTasks(data.tasks);
      if (data.expenses) storage.saveExpenses(data.expenses);
      if (data.theme) storage.saveTheme(data.theme);
      if (data.colorTheme) storage.saveColorTheme(data.colorTheme);
      if (data.weatherLocation) storage.saveWeatherLocation(data.weatherLocation);
      return true;
    } catch (error) {
      console.error('Failed to import data:', error);
      return false;
    }
  },
};
