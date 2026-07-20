import { FormEvent, useState } from 'react';
import { ApiError, getValidationFieldErrors } from '../api/client';
import { CreateCommentPayload, User } from '../types';
import './CommentForm.css';

interface CommentFormProps {
  users: User[];
  onSubmit: (payload: CreateCommentPayload) => Promise<void>;
}

export function CommentForm({ users, onSubmit }: CommentFormProps) {
  const defaultAuthor = users.find((user) => user.role === 'AGENT') ?? users[0];

  const [message, setMessage] = useState('');
  const [createdById, setCreatedById] = useState(defaultAuthor?.id ?? '');
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  function fieldError(name: string) {
    return fieldErrors[name]?.[0];
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError('');
    setFieldErrors({});
    setIsSubmitting(true);

    try {
      await onSubmit({ message, createdById });
      setMessage('');
    } catch (submitError) {
      const validationErrors = getValidationFieldErrors(submitError);
      if (validationErrors) {
        setFieldErrors(validationErrors);
      }

      if (submitError instanceof ApiError) {
        setError(submitError.message);
      } else {
        setError('Failed to add comment. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      {error ? <div className="inline-error">{error}</div> : null}

      <label className="field">
        <span className="field__label">Author</span>
        <select
          className="field__input"
          value={createdById}
          onChange={(event) => setCreatedById(event.target.value)}
          required
        >
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name} ({user.role})
            </option>
          ))}
        </select>
        {fieldError('createdById') ? (
          <span className="field__error">{fieldError('createdById')}</span>
        ) : null}
      </label>

      <label className="field">
        <span className="field__label">Comment</span>
        <textarea
          className="field__input field__textarea"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={3}
          required
          maxLength={2000}
          placeholder="Add an update for this ticket"
        />
        {fieldError('message') ? (
          <span className="field__error">{fieldError('message')}</span>
        ) : null}
      </label>

      <div className="comment-form__actions">
        <button type="submit" className="button button--primary" disabled={isSubmitting}>
          {isSubmitting ? 'Posting...' : 'Add Comment'}
        </button>
      </div>
    </form>
  );
}
