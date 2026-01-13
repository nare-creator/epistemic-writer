import { BookOpen } from 'lucide-react';

interface WriterTabProps {
  content: string;
  setContent: (content: string) => void;
  onSave: () => void;
}

export default function WriterTab({ content, setContent, onSave }: WriterTabProps) {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Your Writing Space</h2>
          <button
            onClick={onSave}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <BookOpen className="w-4 h-4" />
            Save to Library
          </button>
        </div>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full h-96 p-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
          placeholder="Start writing your thoughts here..."
        />
        <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
          {content.length} characters · {content.split(/\s+/).filter(Boolean).length} words
        </div>
      </div>
    </div>
  );
}
