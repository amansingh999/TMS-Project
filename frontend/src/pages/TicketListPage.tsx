import { useCallback, useEffect, useState } from 'react';
import { listTickets, createTicket } from '../api/tickets';
import { listUsers } from '../api/users';
import { ApiError, getErrorMessage } from '../api/client';
import { CreateTicketPayload, ListTicketsFilters, Ticket, TicketStatus, User } from '../types';
import { ErrorMessage } from '../components/ErrorMessage';
import { SearchFilter } from '../components/SearchFilter';
import { TicketForm } from '../components/TicketForm';
import { TicketList } from '../components/TicketList';
import './TicketListPage.css';

export function TicketListPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);

  const [statusInput, setStatusInput] = useState('');
  const [queryInput, setQueryInput] = useState('');
  const [appliedFilters, setAppliedFilters] = useState<ListTicketsFilters>({});

  const loadTickets = useCallback(async (filters: ListTicketsFilters) => {
    setIsLoading(true);
    setError('');

    try {
      const ticketData = await listTickets(filters);
      setTickets(ticketData);
    } catch (loadError) {
      if (loadError instanceof ApiError && loadError.code === 'VALIDATION_ERROR') {
        setError('Invalid search filters. Please adjust and try again.');
      } else {
        setError(getErrorMessage(loadError));
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadUsers = useCallback(async () => {
    try {
      const userData = await listUsers();
      setUsers(userData);
    } catch (loadError) {
      setError(getErrorMessage(loadError));
    }
  }, []);

  useEffect(() => {
    void loadUsers();
  }, [loadUsers]);

  useEffect(() => {
    void loadTickets(appliedFilters);
  }, [appliedFilters, loadTickets]);

  function handleApplyFilters() {
    const nextFilters: ListTicketsFilters = {};

    if (statusInput) {
      nextFilters.status = statusInput as TicketStatus;
    }

    const trimmedQuery = queryInput.trim();
    if (trimmedQuery) {
      nextFilters.q = trimmedQuery;
    }

    setAppliedFilters(nextFilters);
  }

  function handleClearFilters() {
    setStatusInput('');
    setQueryInput('');
    setAppliedFilters({});
  }

  async function handleCreateTicket(payload: CreateTicketPayload) {
    await createTicket(payload);
    setShowCreateForm(false);
    await loadTickets(appliedFilters);
  }

  return (
    <section className="ticket-list-page">
      <div className="ticket-list-page__header">
        <div>
          <h1>Tickets</h1>
          <p className="ticket-list-page__subtitle">View, search, and create support tickets</p>
        </div>
        <button
          type="button"
          className="button button--primary"
          onClick={() => setShowCreateForm(true)}
          disabled={users.length === 0}
        >
          Create Ticket
        </button>
      </div>

      <SearchFilter
        status={statusInput}
        query={queryInput}
        onStatusChange={setStatusInput}
        onQueryChange={setQueryInput}
        onApply={handleApplyFilters}
        onClear={handleClearFilters}
        isLoading={isLoading}
      />

      <ErrorMessage message={error} onDismiss={() => setError('')} />

      <TicketList tickets={tickets} isLoading={isLoading} />

      {showCreateForm && users.length > 0 ? (
        <TicketForm
          users={users}
          onSubmit={handleCreateTicket}
          onCancel={() => setShowCreateForm(false)}
        />
      ) : null}
    </section>
  );
}
