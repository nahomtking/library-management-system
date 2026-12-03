
import { useState } from 'react';

function SpaceBookingPage() {
  const [formData, setFormData] = useState({
    space: '',
    date: '',
    startTime: '',
    endTime: '',
  });

  const [message, setMessage] = useState('');

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });

    setMessage('');
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (formData.endTime <= formData.startTime) {
      setMessage('End time must be later than start time.');
      return;
    }

    setMessage(
      'Your booking details have been captured. Booking submission requires a backend booking endpoint.',
    );
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <h1>Book a Library Space</h1>
        <p>Choose a space and select your preferred time.</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="space">Select Space</label>
          <select
            id="space"
            name="space"
            value={formData.space}
            onChange={handleChange}
            required
          >
            <option value="">Choose a space</option>
            <option value="Study Room 1">Study Room 1</option>
            <option value="Study Room 2">Study Room 2</option>
            <option value="Computer Lab">Computer Lab</option>
            <option value="Group Study Area">Group Study Area</option>
          </select>

          <label htmlFor="date">Booking Date</label>
          <input
            id="date"
            name="date"
            type="date"
            value={formData.date}
            onChange={handleChange}
            min={new Date().toLocaleDateString('en-CA')}
            required
          />

          <label htmlFor="startTime">Start Time</label>
          <input
            id="startTime"
            name="startTime"
            type="time"
            value={formData.startTime}
            onChange={handleChange}
            required
          />

          <label htmlFor="endTime">End Time</label>
          <input
            id="endTime"
            name="endTime"
            type="time"
            value={formData.endTime}
            onChange={handleChange}
            required
          />

          {message && <p>{message}</p>}

          <button type="submit">Review Booking Details</button>
        </form>
      </div>
    </section>
  );
}

export default SpaceBookingPage;
