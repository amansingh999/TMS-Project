import { FormEvent, useState } from 'react';
import { CreateTicketPayload, Priority, User } from '../types';
import { getValidationFieldErrors, ApiError } from '../api/client';
import './TicketForm.css';

interface TicketFormProps {
  users: User[];
  onSubmit: (payload: CreateTicketPayload) => Promise<void>;
  onCancel: () => void;
}

const priorities: Priority[] = ['LOW', 'MEDIUM', 'HIGH', 'URGENT'];

export function TicketForm({ users, onSubmit, onCancel }: TicketFormProps) {
  const defaultCreator = users.find((user) => user.role === 'USER') ?? users[0];
  const agents = users.filter((user) => user.role === 'AGENT' || user.role === 'ADMIN');

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('MEDIUM');
  const [createdById, setCreatedById] = useState(defaultCreator?.id ?? '');
  const [assignedToId, setAssignedToId] = useState('');
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError('');
    setFieldErrors({});
    setIsSubmitting(true);

    try {
      await onSubmit({
        title,
        description,
        priority,
        createdById,
        assignedToId: assignedToId || null,
      });
    } catch (submitError) {
      const validationErrors = getValidationFieldErrors(submitError);
      if (validationErrors) {
        setFieldErrors(validationErrors);
      }

      if (submitError instanceof ApiError) {
        setError(submitError.message);
      } else {
        setError('Failed to create ticket. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  function fieldError(name: string) {
    return fieldErrors[name]?.[0];
  }

  return (
    <div className="ticket-form-overlay">
      <form className="ticket-form" onSubmit={handleSubmit}>
        <div className="ticket-form__header">
          <h2>Create Ticket</h2>
          <button type="button" className="button button--ghost" onClick={onCancel}>
            Close
          </button>
        </div>

        {error ? <div className="ticket-form__error">{error}</div> : null}

        <label className="field">
          <span className="field__label">Title</span>
          <input
            className="field__input"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
            maxLength={200}
          />
          {fieldError('title') ? <span className="field__error">{fieldError('title')}</span> : null}
        </label>

        <label className="field">
          <span className="field__label">Description</span>
          <textarea
            className="field__input field__textarea"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            required
            rows={4}
            maxLength={5000}
          />
          {fieldError('description') ? (
            <span className="field__error">{fieldError('description')}</span>
          ) : null}
        </label>

        <div className="ticket-form__row">
          <label className="field">
            <span className="field__label">Priority</span>
            <select
              className="field__input"
              value={priority}
              onChange={(event) => setPriority(event.target.value as Priority)}
            >
              {priorities.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span className="field__label">Created By</span>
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
        </div>

        <label className="field">
          <span className="field__label">Assignee (optional)</span>
          <select
            className="field__input"
            value={assignedToId}
            onChange={(event) => setAssignedToId(event.target.value)}
          >
            <option value="">Unassigned</option>
            {agents.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name}
              </option>
            ))}
          </select>
          {fieldError('assignedToId') ? (
            <span className="field__error">{fieldError('assignedToId')}</span>
          ) : null}
        </label>

        <div className="ticket-form__actions">
          <button type="button" className="button button--ghost" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="button button--primary" disabled={isSubmitting}>
            {isSubmitting ? 'Creating...' : 'Create Ticket'}
          </button>
        </div>
      </form>
    </div>
  );
}
