import { Link, useParams } from 'react-router-dom';
import { useCallback, useEffect, useState } from 'react';
import { createComment, listComments } from '../api/comments';
import { getTicket, updateTicket, updateTicketStatus } from '../api/tickets';
import { listUsers } from '../api/users';
import { ApiError, getErrorMessage } from '../api/client';
import {
  Comment,
  CreateCommentPayload,
  Ticket,
  TicketStatus,
  UpdateTicketPayload,
  User,
} from '../types';
import { STATUS_LABELS } from '../utils/status-machine';
import { CommentForm } from '../components/CommentForm';
import { CommentList } from '../components/CommentList';
import { ErrorMessage } from '../components/ErrorMessage';
import { StatusSelector } from '../components/StatusSelector';
import { TicketEditForm } from '../components/TicketEditForm';
import './TicketDetailPage.css';

function formatDate(value: string) {
  return new Date(value).toLocaleString();
}

export function TicketDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingComments, setIsLoadingComments] = useState(true);
  const [error, setError] = useState('');

  const loadTicket = useCallback(async () => {
    if (!id) {
      setError('Invalid ticket ID.');
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setIsLoadingComments(true);
    setError('');

    try {
      const [ticketData, userData, commentData] = await Promise.all([
        getTicket(id),
        listUsers(),
        listComments(id),
      ]);
      setTicket(ticketData);
      setUsers(userData);
      setComments(commentData);
    } catch (loadError) {
      if (loadError instanceof ApiError && loadError.code === 'TICKET_NOT_FOUND') {
        setError('Ticket not found.');
      } else {
        setError(getErrorMessage(loadError));
      }
      setTicket(null);
      setComments([]);
    } finally {
      setIsLoading(false);
      setIsLoadingComments(false);
    }
  }, [id]);

  useEffect(() => {
    void loadTicket();
  }, [loadTicket]);

  async function handleSave(payload: UpdateTicketPayload) {
    if (!ticket) {
      return;
    }

    const updated = await updateTicket(ticket.id, payload);
    setTicket(updated);
  }

  async function handleStatusChange(status: TicketStatus) {
    if (!ticket) {
      return;
    }

    const updated = await updateTicketStatus(ticket.id, { status });
    setTicket(updated);
  }

  async function handleAddComment(payload: CreateCommentPayload) {
    if (!ticket) {
      return;
    }

    const comment = await createComment(ticket.id, payload);
    setComments((current) => [...current, comment]);
  }

  if (isLoading) {
    return <p className="ticket-detail-page__state">Loading ticket...</p>;
  }

  if (!ticket) {
    return (
      <section className="ticket-detail-page">
        <Link to="/" className="back-link">
          ← Back to tickets
        </Link>
        <ErrorMessage message={error || 'Ticket not found.'} />
      </section>
    );
  }

  return (
    <section className="ticket-detail-page">
      <Link to="/" className="back-link">
        ← Back to tickets
      </Link>

      <div className="ticket-detail-page__header">
        <div>
          <h1>{ticket.title}</h1>
          <p className="ticket-detail-page__meta">
            Created by {ticket.createdBy.name} on {formatDate(ticket.createdAt)}
          </p>
        </div>
        <span className={`status-badge status-badge--${ticket.status.toLowerCase()}`}>
          {STATUS_LABELS[ticket.status]}
        </span>
      </div>

      <ErrorMessage message={error} onDismiss={() => setError('')} />

      <div className="ticket-detail-page__grid">
        <section className="card ticket-detail-page__overview">
          <div className="card__header">
            <h2>Overview</h2>
          </div>
          <dl className="detail-list">
            <div>
              <dt>Priority</dt>
              <dd>
                <span className={`priority-badge priority-badge--${ticket.priority.toLowerCase()}`}>
                  {ticket.priority}
                </span>
              </dd>
            </div>
            <div>
              <dt>Assignee</dt>
              <dd>{ticket.assignedTo?.name ?? 'Unassigned'}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{STATUS_LABELS[ticket.status]}</dd>
            </div>
            <div>
              <dt>Last updated</dt>
              <dd>{formatDate(ticket.updatedAt)}</dd>
            </div>
          </dl>
          <div className="ticket-detail-page__description">
            <h3>Description</h3>
            <p>{ticket.description}</p>
          </div>

          <section className="ticket-detail-page__comments">
            <div className="card__header">
              <h2>Comments</h2>
            </div>
            <CommentList comments={comments} isLoading={isLoadingComments} />
            {users.length > 0 ? <CommentForm users={users} onSubmit={handleAddComment} /> : null}
          </section>
        </section>

        <div className="ticket-detail-page__sidebar">
          <StatusSelector ticket={ticket} onStatusChange={handleStatusChange} />
          <TicketEditForm ticket={ticket} users={users} onSave={handleSave} />
        </div>
      </div>
    </section>
  );
}
