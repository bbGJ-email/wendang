import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import CommentSection from '../components/CommentSection/CommentSection';
import { getDocumentById, getDocumentComments, addComment, verifyDocumentPassword } from '../services/documentService';
import { Comment } from '../types';

interface ViewPageProps {
  docId: string;
}

const ViewPage: React.FC<ViewPageProps> = ({ docId }) => {
  const [content, setContent] = useState<string>('');
  const [title, setTitle] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [isPasswordRequired, setIsPasswordRequired] = useState<boolean>(false);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [isExpired, setIsExpired] = useState<boolean>(false);
  const [allowComments, setAllowComments] = useState<boolean>(true);
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const fetchDocument = async () => {
      setIsLoading(true);
      setError('');
      
      try {
        const document = await getDocumentById(docId);
        
        if (!document) {
          setError('文档不存在或已被删除');
          setIsLoading(false);
          return;
        }
        
        // 检查文档是否过期
        if (document.expires_at) {
          const expiresAt = new Date(document.expires_at);
          if (expiresAt < new Date()) {
            setIsExpired(true);
            setIsLoading(false);
            return;
          }
        }
        
        // 检查是否需要密码（只有当password不是null或空字符串时才需要）
        if (document.password && document.password.trim() !== '') {
          setIsPasswordRequired(true);
          setIsAuthenticated(false);
        } else {
          setContent(document.content);
          setTitle(document.title);
          setAllowComments(document.allow_comments);
          
          // 获取评论
          const docComments = await getDocumentComments(docId);
          // 转换评论格式，适配CommentSection组件
          const formattedComments = docComments.map(comment => ({
            ...comment,
            createdAt: comment.created_at
          }));
          setComments(formattedComments);
        }
      } catch (err) {
        console.error('获取文档失败:', err);
        setError('获取文档失败，请稍后重试');
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchDocument();
  }, [docId]);

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!password.trim()) {
      alert('请输入密码');
      return;
    }
    
    try {
      const isVerified = await verifyDocumentPassword(docId, password);
      
      if (isVerified) {
        setIsAuthenticated(true);
        // 验证成功后获取文档内容
        const document = await getDocumentById(docId);
        
        if (document) {
          setContent(document.content);
          setTitle(document.title);
          setAllowComments(document.allow_comments);
          
          // 获取评论
          const docComments = await getDocumentComments(docId);
          // 转换评论格式，适配CommentSection组件
          const formattedComments = docComments.map(comment => ({
            ...comment,
            createdAt: comment.created_at
          }));
          setComments(formattedComments);
        }
      } else {
        alert('密码错误，请重新输入');
      }
    } catch (err) {
      console.error('验证密码失败:', err);
      alert('验证密码失败，请稍后重试');
    }
  };

  const handleAddComment = async (comment: string) => {
    try {
      const newComment = await addComment(docId, comment);
      
      if (newComment) {
        // 转换新评论格式，适配CommentSection组件
        const formattedComment = {
          ...newComment,
          createdAt: newComment.created_at
        };
        setComments([...comments, formattedComment]);
      } else {
        alert('添加评论失败，请稍后重试');
      }
    } catch (err) {
      console.error('添加评论失败:', err);
      alert('添加评论失败，请稍后重试');
    }
  };

  if (isLoading) {
    return (
      <div className="view-page max-w-4xl mx-auto text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <h2 className="text-xl font-bold">加载文档中...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="view-page max-w-4xl mx-auto text-center py-12">
        <h1 className="text-3xl font-bold mb-4 text-red-600">错误</h1>
        <p className="text-gray-600">{error}</p>
      </div>
    );
  }

  if (isExpired) {
    return (
      <div className="view-page max-w-4xl mx-auto text-center py-12">
        <h1 className="text-3xl font-bold mb-4 text-red-600">文档已过期</h1>
        <p className="text-gray-600">该文档已超过设定的过期时间，无法访问。</p>
      </div>
    );
  }

  if (isPasswordRequired && !isAuthenticated) {
    return (
      <div className="view-page max-w-2xl mx-auto py-12">
        <h1 className="text-3xl font-bold mb-6 text-center">文档需要密码访问</h1>
        <form onSubmit={handlePasswordSubmit} className="bg-white p-6 rounded-lg shadow">
          <div className="mb-4">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              请输入访问密码
            </label>
            <input
              type="password"
              id="password"
              className="w-full p-2 border border-gray-300 rounded"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="密码"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
          >
            验证
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="view-page max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h1 className="text-3xl font-bold mb-4">{title || '无标题文档'}</h1>
        <div className="markdown-content">
          <ReactMarkdown className="prose max-w-none">
            {content}
          </ReactMarkdown>
        </div>
      </div>
      
      <CommentSection
        comments={comments}
        onAddComment={handleAddComment}
        isAllowed={allowComments}
      />
    </div>
  );
};

export default ViewPage;