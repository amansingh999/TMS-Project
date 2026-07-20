import { Link } from 'react-router-dom';
import { Ticket } from '../types';
import { STATUS_LABELS } from '../utils/status-machine';
import './TicketList.css';

interface TicketListProps {
  tickets: Ticket[];
  isLoading: boolean;
}

function formatDate(value: string) {
  return new Date(value).toLocaleString();
}

export function TicketList({ tickets, isLoading }: TicketListProps) {
  if (isLoading) {
    return <p className="ticket-list__state">Loading tickets...</p>;
  }

  if (tickets.length === 0) {
    return (
      <div className="ticket-list__empty">
        <p>No tickets yet.</p>
        <p className="ticket-list__empty-hint">Create your first ticket to get started.</p>
      </div>
    );
  }

  return (
    <div className="ticket-list">
      <table className="ticket-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Status</th>
            <th>Priority</th>
            <th>Assignee</th>
            <th>Created By</th>
            <th>Created</th>
            <th>Edit</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => (
            <tr key={ticket.id}>
              <td className="ticket-table__title">{ticket.title}</td>
              <td>
                <span className={`status-badge status-badge--${ticket.status.toLowerCase()}`}>
                  {STATUS_LABELS[ticket.status]}
                </span>
              </td>
              <td>
                <span className={`priority-badge priority-badge--${ticket.priority.toLowerCase()}`}>
                  {ticket.priority}
                </span>
              </td>
              <td>{ticket.assignedTo?.name ?? 'Unassigned'}</td>
              <td>{ticket.createdBy.name}</td>
              <td>{formatDate(ticket.createdAt)}</td>
              <td>
                <Link to={`/tickets/${ticket.id}`} className="ticket-table__edit-link">
                  Edit
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
