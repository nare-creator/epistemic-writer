import { Sparkles, FileText, Eye, Library } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

interface HeaderProps {
  activeTab: 'writer' | 'lenses' | 'library';
  setActiveTab: (tab: 'writer' | 'lenses' | 'library') => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export default function Header({ activeTab, setActiveTab, theme, toggleTheme }: HeaderProps) {
  return (
    <header className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Epistemic Writer</h1>
        </div>

        <div className="flex items-center gap-4">
          <nav className="flex gap-1">
            <button
              onClick={() => setActiveTab('writer')}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
                activeTab === 'writer'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <FileText className="w-4 h-4" />
              Writer
              <span className="text-xs opacity-70">⌘1</span>
            </button>
            <button
              onClick={() => setActiveTab('lenses')}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
                activeTab === 'lenses'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <Eye className="w-4 h-4" />
              Lenses
              <span className="text-xs opacity-70">⌘2</span>
            </button>
            <button
              onClick={() => setActiveTab('library')}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
                activeTab === 'library'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <Library className="w-4 h-4" />
              Library
              <span className="text-xs opacity-70">⌘3</span>
            </button>
          </nav>

          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </div>
      </div>
    </header>
  );
}
