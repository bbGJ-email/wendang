import { useState } from 'react';
import Editor from '../components/Editor/Editor';
import ShareSettings from '../components/ShareSettings/ShareSettings';
import { ShareSettings as ShareSettingsType } from '../types';
import { createDocument } from '../services/documentService';

const EditorPage: React.FC = () => {
  const [content, setContent] = useState<string>('');
  const [shareSettings, setShareSettings] = useState<ShareSettingsType>({
    password: '',
    expiresAt: null,
    allowComments: true
  });
  const [shareLink, setShareLink] = useState<string>('');
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const document = await createDocument({
        content,
        title: '无标题文档', // 可以从内容中提取标题，暂时使用默认值
        password: shareSettings.password,
        expires_at: shareSettings.expiresAt,
        allow_comments: shareSettings.allowComments
      });

      if (document) {
        const link = `${window.location.origin}/view/${document.id}`;
        setShareLink(link);
      } else {
        alert('保存文档失败，请稍后重试！');
      }
    } catch (error) {
      console.error('保存文档异常:', error);
      alert('保存文档失败，请稍后重试！');
    } finally {
      setIsSaving(false);
    }
  };

  const copyToClipboard = () => {
    if (shareLink) {
      navigator.clipboard.writeText(shareLink);
      alert('链接已复制到剪贴板！');
    }
  };

  return (
    <div className="editor-page">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">星空文档编辑器</h1>
          <button
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving ? '保存中...' : '保存并生成分享链接'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Editor
              initialContent={content}
              onChange={setContent}
            />
          </div>
          
          <div>
            <ShareSettings
              onSettingsChange={setShareSettings}
            />
            
            {shareLink && (
              <div className="mt-6 bg-green-50 p-6 rounded-lg shadow">
                <h2 className="text-xl font-bold mb-2">分享链接</h2>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={shareLink}
                    readOnly
                    className="flex-1 p-2 border border-gray-300 rounded"
                  />
                  <button
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    onClick={copyToClipboard}
                  >
                    复制
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditorPage;