import { FormEvent, useEffect, useState } from 'react';
import { ApiError } from '../api/client';
import { Ticket, TicketStatus } from '../types';
import { getAllowedTransitions, isTerminalStatus, STATUS_LABELS } from '../utils/status-machine';
import './StatusSelector.css';

interface StatusSelectorProps {
  ticket: Ticket;
  onStatusChange: (status: TicketStatus) => Promise<void>;
}

export function StatusSelector({ ticket, onStatusChange }: StatusSelectorProps) {
  const allowedTransitions = getAllowedTransitions(ticket.status);
  const [selectedStatus, setSelectedStatus] = useState<TicketStatus | ''>('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setSelectedStatus('');
    setError('');
    setSuccess('');
  }, [ticket.status]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();

    if (!selectedStatus) {
      return;
    }

    setError('');
    setSuccess('');
    setIsSubmitting(true);

    try {
      await onStatusChange(selectedStatus);
      setSuccess(`Status updated to ${STATUS_LABELS[selectedStatus]}.`);
      setSelectedStatus('');
    } catch (statusError) {
      if (statusError instanceof ApiError && statusError.code === 'INVALID_STATUS_TRANSITION') {
        setError(statusError.message);
      } else if (statusError instanceof ApiError) {
        setError(statusError.message);
      } else {
        setError('Failed to update status. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="status-selector card">
      <div className="card__header">
        <h2>Status</h2>
        <span className={`status-badge status-badge--${ticket.status.toLowerCase()}`}>
          {STATUS_LABELS[ticket.status]}
        </span>
      </div>

      {isTerminalStatus(ticket.status) ? (
        <p className="status-selector__hint">This ticket is in a terminal state and cannot be changed.</p>
      ) : (
        <form className="status-selector__form" onSubmit={handleSubmit}>
          <label className="field">
            <span className="field__label">Change status to</span>
            <select
              className="field__input"
              value={selectedStatus}
              onChange={(event) => setSelectedStatus(event.target.value as TicketStatus)}
              required
            >
              <option value="">Select next status</option>
              {allowedTransitions.map((status) => (
                <option key={status} value={status}>
                  {STATUS_LABELS[status]}
                </option>
              ))}
            </select>
          </label>

          {error ? <div className="inline-error">{error}</div> : null}
          {success ? <div className="inline-success">{success}</div> : null}

          <button
            type="submit"
            className="button button--primary"
            disabled={isSubmitting || !selectedStatus}
          >
            {isSubmitting ? 'Updating...' : 'Update Status'}
          </button>
        </form>
      )}
    </section>
  );
}
