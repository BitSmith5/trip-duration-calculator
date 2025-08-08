import { useState } from 'react';
import { differenceInDays, parseISO } from 'date-fns';
import './TripCalculator.css';

export function TripCalculator() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [duration, setDuration] = useState<number | null>(null);
  const [error, setError] = useState('');

  function calculateDuration() {
    setError('');
    if (!startDate || !endDate) {
      setError('Please select both start and end dates.');
      return;
    }

    const start = parseISO(startDate);
    const end = parseISO(endDate);

    if (end < start) {
      setError('End date cannot be before start date.');
      return;
    }

    const days = differenceInDays(end, start);
    setDuration(days);
  }

  return (
    <div className="trip-calculator">
      <h1>Trip Duration Calculator</h1>
      <div>
        <label className="date-label">
          Start Date:
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </label>
      </div>
      <div>
        <label className="date-label">
          End Date:
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </label>
      </div>
      <button onClick={calculateDuration}>Calculate Duration</button>
      {error && <p className="error-message">{error}</p>}
      {duration !== null && !error && (
        <p className="duration-result">Trip Duration: {duration} day(s)</p>
      )}
    </div>
  );
}