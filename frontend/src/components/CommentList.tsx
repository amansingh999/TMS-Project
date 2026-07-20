import { Comment } from '../types';
import './CommentList.css';

interface CommentListProps {
  comments: Comment[];
  isLoading: boolean;
}

function formatDate(value: string) {
  return new Date(value).toLocaleString();
}

export function CommentList({ comments, isLoading }: CommentListProps) {
  if (isLoading) {
    return <p className="comment-list__state">Loading comments...</p>;
  }

  if (comments.length === 0) {
    return (
      <div className="comment-list__empty">
        <p>No comments yet.</p>
        <p className="comment-list__empty-hint">Be the first to add an update.</p>
      </div>
    );
  }

  return (
    <ul className="comment-list">
      {comments.map((comment) => (
        <li key={comment.id} className="comment-list__item">
          <div className="comment-list__meta">
            <strong>{comment.createdBy.name}</strong>
            <span>{formatDate(comment.createdAt)}</span>
          </div>
          <p className="comment-list__message">{comment.message}</p>
        </li>
      ))}
    </ul>
  );
}
