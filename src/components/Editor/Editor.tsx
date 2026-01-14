import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

interface EditorProps {
  initialContent?: string;
  onChange?: (content: string) => void;
}

const Editor: React.FC<EditorProps> = ({ initialContent = '', onChange }) => {
  const [content, setContent] = useState<string>(initialContent);
  const [isPreview, setIsPreview] = useState<boolean>(false);

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newContent = e.target.value;
    setContent(newContent);
    onChange?.(newContent);
  };

  return (
    <div className="editor-container">
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-bold">文档编辑</h2>
        <div className="flex gap-2">
          <button
            className={`px-4 py-2 rounded ${!isPreview ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
            onClick={() => setIsPreview(false)}
          >
            编辑
          </button>
          <button
            className={`px-4 py-2 rounded ${isPreview ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
            onClick={() => setIsPreview(true)}
          >
            预览
          </button>
        </div>
      </div>
      
      <div className="border rounded-lg overflow-hidden">
        {!isPreview ? (
          <textarea
            className="w-full h-[600px] p-4 border-none outline-none resize-none font-mono text-sm"
            value={content}
            onChange={handleContentChange}
            placeholder="开始编写你的Markdown文档..."
          />
        ) : (
          <div className="p-6 bg-gray-50 h-[600px] overflow-y-auto">
            <ReactMarkdown
              className="prose max-w-none"
            >
              {content}
            </ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
};

export default Editor;