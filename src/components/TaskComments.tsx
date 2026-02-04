import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { commentApi } from '../services/api/comment.api';
import { Comment } from '../services/api/types';
import { Button } from './Button';
import { useBoardPermissions } from '../hooks/useBoardPermissions';

interface TaskCommentsProps {
  taskId: string;
  boardId: string;
}

interface CommentFormData {
  content: string;
}

export const TaskComments = ({ taskId, boardId }: TaskCommentsProps) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { canComment } = useBoardPermissions();

  const { register, handleSubmit, reset } = useForm<CommentFormData>();

  const fetchComments = async () => {
    try {
      setIsLoading(true);
      const response = await commentApi.getComments(boardId, taskId);
      setComments(response.data.data || []);
    } catch (error) {
      console.error('Failed to load comments');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (taskId && boardId) {
      fetchComments();
    }
  }, [taskId, boardId]);

  const onAddComment = async (data: CommentFormData) => {
    try {
      const response = await commentApi.createComment(boardId, taskId, { content: data.content });
      setComments(prev => [response.data.data, ...prev]);
      reset();
      toast.success('Comment added');
    } catch (error) {
      toast.error('Failed to add comment');
    }
  };

  return (
    <div className="mt-6 border-t pt-4">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">Comments</h3>
      
      {/* Add Comment Form - Only for users with comment permission */}
      {canComment && (
        <form onSubmit={handleSubmit(onAddComment)} className="mb-4">
          <textarea
            placeholder="Write a comment..."
            {...register('content', { required: true })}
            className="w-full p-2 text-sm border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none resize-none"
            rows={2}
          />
          <div className="flex justify-end mt-1">
            <Button type="submit" size="sm">Comment</Button>
          </div>
        </form>
      )}

      {/* Comment List */}
      <div className="space-y-3 max-h-60 overflow-y-auto">
        {isLoading ? (
          <p className="text-xs text-gray-500">Loading comments...</p>
        ) : comments.length === 0 ? (
          <p className="text-xs text-gray-500 italic">No comments yet.</p>
        ) : (
          comments.map(comment => (
            <div key={comment._id} className="bg-gray-50 p-2.5 rounded-lg text-sm">
              <div className="flex justify-between items-start mb-1">
                <span className="font-semibold text-xs text-gray-900">User</span> {/* Populate Name if possible */}
                <span className="text-[10px] text-gray-400">
                  {new Date(comment.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className="text-gray-700 whitespace-pre-wrap">{comment.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
