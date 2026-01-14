import { useState } from 'react';
import { Comment } from '../../types';

interface CommentSectionProps {
  comments: Comment[];
  onAddComment?: (content: string) => void;
  isAllowed: boolean;
}

const CommentSection: React.FC<CommentSectionProps> = ({ 
  comments = [], 
  onAddComment, 
  isAllowed 
}) => {
  const [newComment, setNewComment] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim() && onAddComment) {
      onAddComment(newComment.trim());
      setNewComment('');
    }
  };

  if (!isAllowed) {
    return (
      <div className="comment-section bg-gray-50 p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4">评论</h2>
        <p className="text-gray-500">此文档未开启评论功能</p>
      </div>
    );
  }

  return (
    <div className="comment-section bg-gray-50 p-6 rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">评论</h2>
      
      <form onSubmit={handleSubmit} className="mb-6">
        <textarea
          placeholder="写下你的评论..."
          className="w-full p-2 border border-gray-300 rounded mb-2"
          rows={3}
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        />
        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            disabled={!newComment.trim()}
          >
            提交评论
          </button>
        </div>
      </form>

      <div className="comments-list space-y-4">
        {comments.length === 0 ? (
          <p className="text-gray-500">暂无评论，快来抢沙发吧！</p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="comment bg-white p-4 rounded shadow">
              <p className="mb-2">{comment.content}</p>
              <p className="text-sm text-gray-500">
                {new Date(comment.createdAt || comment.created_at || Date.now()).toLocaleString()}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CommentSection;