import { Eye } from 'lucide-react';

interface LensesTabProps {
  content: string;
  setContent: (content: string) => void;
  lensPrompt: string;
  setLensPrompt: (prompt: string) => void;
  lensResult: string;
  loading: boolean;
  onAnalyze: () => void;
}

export default function LensesTab({
  content,
  setContent,
  lensPrompt,
  setLensPrompt,
  lensResult,
  loading,
  onAnalyze,
}: LensesTabProps) {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Perspectival Analysis</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Analyze your writing through different epistemic lenses. Enter a perspective or question below.
        </p>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Your Content
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full h-32 p-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
              placeholder="Paste or write content to analyze..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Lens / Perspective
            </label>
            <input
              type="text"
              value={lensPrompt}
              onChange={(e) => setLensPrompt(e.target.value)}
              className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              placeholder="e.g., 'Analyze from a skeptical perspective' or 'What are the implicit assumptions?'"
            />
          </div>

          <button
            onClick={onAnalyze}
            disabled={loading || !content.trim() || !lensPrompt.trim()}
            className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <Eye className="w-5 h-5" />
            {loading ? 'Analyzing...' : 'Analyze Through Lens'}
          </button>
        </div>
      </div>

      {lensResult && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Analysis Result</h3>
          <div className="prose dark:prose-invert max-w-none">
            <div className="whitespace-pre-wrap text-gray-700 dark:text-gray-300">
              {lensResult}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
