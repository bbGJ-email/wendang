import { useState, useEffect } from 'react';
import { ShareSettings as ShareSettingsType } from '../../types';

interface ShareSettingsProps {
  onSettingsChange?: (settings: ShareSettingsType) => void;
}

const ShareSettings: React.FC<ShareSettingsProps> = ({ onSettingsChange }) => {
  const [password, setPassword] = useState<string>('');
  const [expiresAt, setExpiresAt] = useState<Date | null>(null);
  const [allowComments, setAllowComments] = useState<boolean>(true);

  const handleChange = () => {
    const settings: ShareSettingsType = {
      password,
      expiresAt,
      allowComments
    };
    onSettingsChange?.(settings);
  };

  // 使用useEffect监听所有状态变化，确保获取到最新的状态值
  useEffect(() => {
    handleChange();
  }, [password, expiresAt, allowComments, onSettingsChange]);

  return (
    <div className="share-settings bg-gray-50 p-6 rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">分享设置</h2>
      
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-2">密码保护</h3>
          <input
            type="password"
            placeholder="设置访问密码（可选）"
            className="w-full p-2 border border-gray-300 rounded"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
          />
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2">过期时间</h3>
          <input
            type="datetime-local"
            className="w-full p-2 border border-gray-300 rounded"
            onChange={(e) => {
              setExpiresAt(e.target.value ? new Date(e.target.value) : null);
              handleChange();
            }}
          />
          <p className="text-sm text-gray-500 mt-1">留空表示永不过期</p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2">允许评论</h3>
          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={allowComments}
              className="mr-2"
              onChange={(e) => {
                setAllowComments(e.target.checked);
                handleChange();
              }}
            />
            <span>启用文档评论功能</span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default ShareSettings;