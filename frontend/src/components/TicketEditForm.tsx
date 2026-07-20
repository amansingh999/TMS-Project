import { FormEvent, useEffect, useState } from 'react';
import { ApiError, getValidationFieldErrors } from '../api/client';
import { Priority, Ticket, UpdateTicketPayload, User } from '../types';
import './TicketEditForm.css';

interface TicketEditFormProps {
  ticket: Ticket;
  users: User[];
  onSave: (payload: UpdateTicketPayload) => Promise<void>;
}

const priorities: Priority[] = ['LOW', 'MEDIUM', 'HIGH', 'URGENT'];

export function TicketEditForm({ ticket, users, onSave }: TicketEditFormProps) {
  const agents = users.filter((user) => user.role === 'AGENT' || user.role === 'ADMIN');

  const [title, setTitle] = useState(ticket.title);
  const [description, setDescription] = useState(ticket.description);
  const [priority, setPriority] = useState(ticket.priority);
  const [assignedToId, setAssignedToId] = useState(ticket.assignedToId ?? '');
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setTitle(ticket.title);
    setDescription(ticket.description);
    setPriority(ticket.priority);
    setAssignedToId(ticket.assignedToId ?? '');
    setError('');
    setFieldErrors({});
    setSuccess('');
  }, [ticket]);

  function fieldError(name: string) {
    return fieldErrors[name]?.[0];
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError('');
    setFieldErrors({});
    setSuccess('');
    setIsSubmitting(true);

    try {
      await onSave({
        title,
        description,
        priority,
        assignedToId: assignedToId || null,
      });
      setSuccess('Ticket updated successfully.');
    } catch (saveError) {
      const validationErrors = getValidationFieldErrors(saveError);
      if (validationErrors) {
        setFieldErrors(validationErrors);
      }

      if (saveError instanceof ApiError) {
        setError(saveError.message);
      } else {
        setError('Failed to update ticket. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="ticket-edit-form card">
      <div className="card__header">
        <h2>Edit Ticket</h2>
      </div>

      <form className="ticket-edit-form__form" onSubmit={handleSubmit}>
        {error ? <div className="inline-error">{error}</div> : null}
        {success ? <div className="inline-success">{success}</div> : null}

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
            rows={5}
            maxLength={5000}
          />
          {fieldError('description') ? (
            <span className="field__error">{fieldError('description')}</span>
          ) : null}
        </label>

        <div className="ticket-edit-form__row">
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
            <span className="field__label">Assignee</span>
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
        </div>

        <div className="ticket-edit-form__actions">
          <button type="submit" className="button button--primary" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </section>
  );
}
