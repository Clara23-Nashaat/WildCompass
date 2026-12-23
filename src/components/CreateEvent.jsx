import React, { useState } from 'react';
import './CreateEvent.css';
import eventBanner from '../assets/create-event-banner.png';
import calendarIcon from '../assets/event-calendar-icon.svg';
import attendanceIcon from '../assets/event-attendance-icon.svg';
import chevronDownIcon from '../assets/event-chevron-down.svg';

const ACTIVITY_TYPES = [
  'Camp',
  'Training',
  'Community Service',
  'Trip',
];

const TROOP_OPTIONS = [
  'All Troops',
  'Troop 1',
  'Troop 2',
  'Troop 3',
];

const GEAR_CATEGORIES = [
  'Camping Gear',
  'Navigation & Safety',
  'First Aid & Medical',
  'Cooking & Water',
];

function CreateEvent({ onEventCreated }) {
  const [formData, setFormData] = useState({
    eventName: '',
    description: '',
    eventDate: '',
    location: '',
    activityType: 'Camp',
    troop: '',
    attendance: '',
    totalBudget: '',
    suppliesCategory: '',
  });
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (successMessage) {
      setSuccessMessage('');
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.eventName.trim() || !formData.eventDate) return;

    const createdName = formData.eventName.trim();
    const newEvent = {
      ...formData,
      eventName: createdName,
      id: Date.now(),
      troop: formData.troop || 'All Troops',
    };

    const existingEvents = JSON.parse(
      localStorage.getItem('wildcompass_events') || '[]'
    );
    localStorage.setItem(
      'wildcompass_events',
      JSON.stringify([newEvent, ...existingEvents])
    );

    if (onEventCreated) {
      onEventCreated(newEvent);
    }

    setSuccessMessage(`"${createdName}" event created successfully.`);
    setFormData({
      eventName: '',
      description: '',
      eventDate: '',
      location: '',
      activityType: 'Camp',
      troop: '',
      attendance: '',
      totalBudget: '',
      suppliesCategory: '',
    });
  };

  return (
    <section className="create-event-page">
      <header className="ce-hero-banner">
        <img
          src={eventBanner}
          alt="Create Event"
          className="ce-hero-banner-img"
        />
        <div className="ce-hero-banner-overlay">
          <h1 className="ce-hero-banner-title">Create Event</h1>
          <p className="ce-hero-banner-subtitle">Plan your next adventure together</p>
        </div>
      </header>

      <div className="create-event-container">
        <form className="create-event-form" onSubmit={handleSubmit}>
          <div className="create-event-col-left">
            <div className="ce-field">
              <label htmlFor="eventName" className="ce-label">
                Event Name<span className="ce-required">*</span>
              </label>
              <input
                id="eventName"
                name="eventName"
                type="text"
                className="ce-control ce-input-left"
                placeholder="Event Name"
                value={formData.eventName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="ce-field">
              <label htmlFor="description" className="ce-label">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                className="ce-control ce-textarea-left"
                placeholder="Enter a detailed description of the event, include the purpose, agenda, required gear, and any special instructions for participants."
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <div className="ce-field">
              <label htmlFor="eventDate" className="ce-label">
                Event Date<span className="ce-required">*</span>
              </label>
              <div className="ce-input-with-icon ce-input-left">
                <input
                  id="eventDate"
                  name="eventDate"
                  type="date"
                  className="ce-inner-input"
                  value={formData.eventDate}
                  onChange={handleChange}
                  required
                />
                <img
                  src={calendarIcon}
                  alt=""
                  aria-hidden="true"
                  className="ce-calendar-icon"
                />
              </div>
            </div>

            <div className="ce-field">
              <label htmlFor="location" className="ce-label">
                Location
              </label>
              <input
                id="location"
                name="location"
                type="text"
                className="ce-control ce-input-left"
                placeholder="Location"
                value={formData.location}
                onChange={handleChange}
              />
            </div>

            <div className="ce-field ce-field--activity-type">
              <span className="ce-label">Activity Type</span>
              <div className="ce-radio-list" role="radiogroup" aria-label="Activity Type">
                {ACTIVITY_TYPES.map((type) => {
                  const isChecked = formData.activityType === type;
                  return (
                    <label key={type} className="ce-radio-item">
                      <input
                        type="radio"
                        name="activityType"
                        value={type}
                        checked={isChecked}
                        onChange={handleChange}
                        className="ce-radio-native"
                      />
                      <span
                        className={`ce-radio-circle ${
                          isChecked ? 'ce-radio-circle--checked' : ''
                        }`}
                        aria-hidden="true"
                      >
                        {isChecked && <span className="ce-radio-dot" />}
                      </span>
                      <span className="ce-radio-label">{type}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="create-event-col-right">
            <div className="ce-field">
              <label htmlFor="troop" className="ce-label">
                Troop (optional - leave blank for all troops)
              </label>
              <div className="ce-select-wrap ce-input-right">
                <select
                  id="troop"
                  name="troop"
                  className={`ce-select ${!formData.troop ? 'ce-is-placeholder' : ''}`}
                  value={formData.troop}
                  onChange={handleChange}
                >
                  <option value="">All Troops</option>
                  {TROOP_OPTIONS.filter((t) => t !== 'All Troops').map((troop) => (
                    <option key={troop} value={troop}>
                      {troop}
                    </option>
                  ))}
                </select>
                <img
                  src={chevronDownIcon}
                  alt=""
                  aria-hidden="true"
                  className="ce-chevron-icon"
                />
              </div>
            </div>

            <div className="ce-field">
              <label htmlFor="attendance" className="ce-label">
                Attendance
              </label>
              <div className="ce-input-with-icon ce-input-right">
                <input
                  id="attendance"
                  name="attendance"
                  type="number"
                  min="1"
                  className="ce-inner-input"
                  placeholder="1"
                  value={formData.attendance}
                  onChange={handleChange}
                />
                <img
                  src={attendanceIcon}
                  alt=""
                  aria-hidden="true"
                  className="ce-attendance-icon"
                />
              </div>
            </div>

            <div className="ce-field">
              <label htmlFor="totalBudget" className="ce-label">
                Total Budget (EGP)
              </label>
              <input
                id="totalBudget"
                name="totalBudget"
                type="number"
                min="0"
                step="any"
                className="ce-control ce-input-right"
                placeholder="e.g., 1500"
                value={formData.totalBudget}
                onChange={handleChange}
              />
            </div>

            <div className="ce-field">
              <label htmlFor="suppliesCategory" className="ce-label">
                Supplies Needed / Category of Gear
              </label>
              <div className="ce-select-wrap ce-input-right">
                <select
                  id="suppliesCategory"
                  name="suppliesCategory"
                  className={`ce-select ${
                    !formData.suppliesCategory ? 'ce-is-placeholder' : ''
                  }`}
                  value={formData.suppliesCategory}
                  onChange={handleChange}
                >
                  <option value="">Supplies Needed / Category of Gear</option>
                  {GEAR_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                <img
                  src={chevronDownIcon}
                  alt=""
                  aria-hidden="true"
                  className="ce-chevron-icon"
                />
              </div>
            </div>

            <div className="ce-submit-container">
              <button type="submit" className="ce-submit-btn">
                Create Event
              </button>

              {successMessage && (
                <p className="ce-success-msg" role="status">
                  {successMessage}
                </p>
              )}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}

export default CreateEvent;