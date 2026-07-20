import { FormEvent } from 'react';
import { TicketStatus } from '../types';
import { STATUS_LABELS } from '../utils/status-machine';
import './SearchFilter.css';

interface SearchFilterProps {
  status: string;
  query: string;
  onStatusChange: (status: string) => void;
  onQueryChange: (query: string) => void;
  onApply: () => void;
  onClear: () => void;
  isLoading?: boolean;
}

const statusOptions: Array<{ value: string; label: string }> = [
  { value: '', label: 'All statuses' },
  ...(['OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED', 'CANCELLED'] as TicketStatus[]).map(
    (status) => ({
      value: status,
      label: STATUS_LABELS[status],
    })
  ),
];

export function SearchFilter({
  status,
  query,
  onStatusChange,
  onQueryChange,
  onApply,
  onClear,
  isLoading = false,
}: SearchFilterProps) {
  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onApply();
  }

  return (
    <form className="search-filter card" onSubmit={handleSubmit}>
      <div className="search-filter__fields">
        <label className="field search-filter__field">
          <span className="field__label">Search</span>
          <input
            className="field__input"
            type="search"
            placeholder="Search title or description"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
          />
        </label>

        <label className="field search-filter__field">
          <span className="field__label">Status</span>
          <select
            className="field__input"
            value={status}
            onChange={(event) => onStatusChange(event.target.value)}
          >
            {statusOptions.map((option) => (
              <option key={option.value || 'all'} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="search-filter__actions">
        <button type="button" className="button button--ghost" onClick={onClear} disabled={isLoading}>
          Clear
        </button>
        <button type="submit" className="button button--primary" disabled={isLoading}>
          {isLoading ? 'Searching...' : 'Apply Filters'}
        </button>
      </div>
    </form>
  );
}
