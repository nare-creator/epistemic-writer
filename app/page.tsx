'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import WriterTab from '@/components/WriterTab';
import LensesTab from '@/components/LensesTab';
import LibraryTab from '@/components/LibraryTab';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'writer' | 'lenses' | 'library'>('writer');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [content, setContent] = useState('');
  const [lensPrompt, setLensPrompt] = useState('');
  const [lensResult, setLensResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [savedDocuments, setSavedDocuments] = useState<{ id: string; title: string; content: string; date: string }[]>([]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey) {
        switch (e.key) {
          case '1':
            e.preventDefault();
            setActiveTab('writer');
            break;
          case '2':
            e.preventDefault();
            setActiveTab('lenses');
            break;
          case '3':
            e.preventDefault();
            setActiveTab('library');
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const saveDocument = () => {
    if (!content.trim()) return;

    const newDoc = {
      id: Date.now().toString(),
      title: content.split('\n')[0].substring(0, 50) || 'Untitled',
      content: content,
      date: new Date().toISOString(),
    };

    setSavedDocuments([newDoc, ...savedDocuments]);
    alert('Document saved to library!');
  };

  const exportToMarkdown = (doc: { title: string; content: string; date: string }) => {
    const markdown = `# ${doc.title}

*Created: ${new Date(doc.date).toLocaleDateString()}*

---

${doc.content}
`;

    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${doc.title.replace(/[^a-z0-9]/gi, '_')}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const analyzeThroughLens = async () => {
    if (!lensPrompt.trim()) {
      alert('Please enter a prompt for the lens analysis');
      return;
    }

    setLoading(true);
    setLensResult('');

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          content: content,
          lens: lensPrompt,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to analyze');
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          setLensResult(prev => prev + chunk);
        }
      }
    } catch (error) {
      console.error('Error analyzing:', error);
      setLensResult('Error: Could not generate analysis. Make sure you have set up the Claude API key in .env.local');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main className="container mx-auto px-4 py-8">
        {activeTab === 'writer' && (
          <WriterTab content={content} setContent={setContent} onSave={saveDocument} />
        )}

        {activeTab === 'lenses' && (
          <LensesTab
            content={content}
            setContent={setContent}
            lensPrompt={lensPrompt}
            setLensPrompt={setLensPrompt}
            lensResult={lensResult}
            loading={loading}
            onAnalyze={analyzeThroughLens}
          />
        )}

        {activeTab === 'library' && (
          <LibraryTab documents={savedDocuments} onExport={exportToMarkdown} />
        )}
      </main>
    </div>
  );
}
