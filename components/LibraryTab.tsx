import { Library, Download } from 'lucide-react';

interface Document {
  id: string;
  title: string;
  content: string;
  date: string;
}

interface LibraryTabProps {
  documents: Document[];
  onExport: (doc: Document) => void;
}

export default function LibraryTab({ documents, onExport }: LibraryTabProps) {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Your Document Library</h2>

        {documents.length === 0 ? (
          <div className="text-center py-12">
            <Library className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 dark:text-gray-400">No documents saved yet. Start writing and save your work!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-blue-500 dark:hover:border-blue-400 transition-colors"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white">{doc.title}</h3>
                  <button
                    onClick={() => onExport(doc)}
                    className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition-colors flex items-center gap-1 text-sm"
                  >
                    <Download className="w-4 h-4" />
                    Export MD
                  </button>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                  {new Date(doc.date).toLocaleDateString()} at {new Date(doc.date).toLocaleTimeString()}
                </p>
                <p className="text-gray-700 dark:text-gray-300 line-clamp-3">{doc.content}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
