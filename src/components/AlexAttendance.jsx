import React, { useEffect, useMemo, useState } from 'react';
import './AlexAttendance.css';
import excelIcon from '../assets/attendance-excel-icon.svg';
import qrIcon from '../assets/attendance-qr-icon.svg';
import eventFilterIcon from '../assets/attendance-event-icon.svg';
import filterByIcon from '../assets/attendance-filter-icon.svg';
import personFilterIcon from '../assets/attendance-person-icon.svg';
import chevronDownIcon from '../assets/event-chevron-down.svg';
import presentIcon from '../assets/attendance-present-icon.svg';
import lateIcon from '../assets/attendance-late-icon.svg';
import tooLateIcon from '../assets/attendance-too-late-icon.svg';
import absentIcon from '../assets/attendance-absent-icon.svg';
import excusedIcon from '../assets/attendance-excused-icon.svg';
import rateIcon from '../assets/attendance-rate-icon.svg';

const EVENTS_LIST = [
  { id: 'all', label: 'All Events' },
  { id: 'friday-troop', label: 'Friday Troop Meeting' },
  { id: 'wadi-degla-camp', label: 'Wadi Degla Day Camp' },
  { id: 'first-aid-workshop', label: 'First Aid Workshop' },
];

const INITIAL_RECORDS = [
  {
    id: 1,
    personName: 'Omar Hassan',
    troop: 'Scouts',
    eventId: 'friday-troop',
    eventName: 'Friday Troop Meeting',
    status: 'present',
  },
  {
    id: 2,
    personName: 'Salma Mahmoud',
    troop: 'Scouts',
    eventId: 'friday-troop',
    eventName: 'Friday Troop Meeting',
    status: 'late',
  },
  {
    id: 3,
    personName: 'Youssef Karim',
    troop: 'Cubs',
    eventId: 'wadi-degla-camp',
    eventName: 'Wadi Degla Day Camp',
    status: 'too-late',
  },
  {
    id: 4,
    personName: 'Nour Adel',
    troop: 'Venturers',
    eventId: 'wadi-degla-camp',
    eventName: 'Wadi Degla Day Camp',
    status: 'absent',
  },
  {
    id: 5,
    personName: 'Mostafa Tarek',
    troop: 'Rovers',
    eventId: 'first-aid-workshop',
    eventName: 'First Aid Workshop',
    status: 'excused',
  },
];

function AlexAttendance() {
  const [records, setRecords] = useState(INITIAL_RECORDS);
  const [selectedEvent, setSelectedEvent] = useState('');
  const [filterBy, setFilterBy] = useState('');
  const [selectedPerson, setSelectedPerson] = useState('');
  const [checkedCards, setCheckedCards] = useState({});
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [qrInputValue, setQrInputValue] = useState('');
  const [actionNotice, setActionNotice] = useState('');

  useEffect(() => {
    if (!actionNotice) return;

    const handleClearNotice = (e) => {
      if (e.target.closest('.aa-confirm-btn')) return;
      setActionNotice('');
    };

    document.addEventListener('pointerdown', handleClearNotice);
    return () => document.removeEventListener('pointerdown', handleClearNotice);
  }, [actionNotice]);

  const handleToggleCard = (cardId) => {
    setActionNotice('');
    setCheckedCards((prev) => ({
      ...prev,
      [cardId]: !prev[cardId],
    }));
  };

  const peopleOptions = useMemo(() => {
    const uniqueNames = Array.from(new Set(records.map((item) => item.personName)));
    return uniqueNames;
  }, [records]);

  const filteredRecords = useMemo(() => {
    return records.filter((item) => {
      const matchesEvent =
        !selectedEvent || selectedEvent === 'all' || item.eventId === selectedEvent;
      const matchesPerson = !selectedPerson || item.personName === selectedPerson;
      const matchesFilter =
        !filterBy ||
        filterBy === 'all' ||
        item.troop.toLowerCase() === filterBy.toLowerCase() ||
        item.status === filterBy;
      return matchesEvent && matchesPerson && matchesFilter;
    });
  }, [records, selectedEvent, filterBy, selectedPerson]);

  const stats = useMemo(() => {
    const present = filteredRecords.filter((r) => r.status === 'present').length;
    const late = filteredRecords.filter((r) => r.status === 'late').length;
    const tooLate = filteredRecords.filter((r) => r.status === 'too-late').length;
    const absent = filteredRecords.filter((r) => r.status === 'absent').length;
    const excused = filteredRecords.filter((r) => r.status === 'excused').length;

    const totalTracked = present + late + tooLate + absent + excused;
    const attendedWeight = present + late * 0.75 + tooLate * 0.5;
    const rate =
      totalTracked > 0 ? Math.round((attendedWeight / totalTracked) * 100) : 0;

    return { present, late, tooLate, absent, excused, rate };
  }, [filteredRecords]);

  const statCards = [
    {
      id: 'present',
      label: 'Present',
      value: `${stats.present}`,
      icon: presentIcon,
      iconClass: 'aa-stat-icon--present',
    },
    {
      id: 'late',
      label: 'Late',
      value: `${stats.late}`,
      icon: lateIcon,
      iconClass: 'aa-stat-icon--late',
    },
    {
      id: 'too-late',
      label: 'Too Late',
      value: `${stats.tooLate}`,
      icon: tooLateIcon,
      iconClass: 'aa-stat-icon--too-late',
    },
    {
      id: 'absent',
      label: 'Absent',
      value: `${stats.absent}`,
      icon: absentIcon,
      iconClass: 'aa-stat-icon--absent',
    },
    {
      id: 'excused',
      label: 'Excused',
      value: `${stats.excused}`,
      icon: excusedIcon,
      iconClass: 'aa-stat-icon--excused',
    },
    {
      id: 'rate',
      label: 'Rate',
      value: `${stats.rate} %`,
      icon: rateIcon,
      iconClass: 'aa-stat-icon--rate',
    },
  ];

  const handleExportExcel = () => {
    const rows = [
      ['Member Name', 'Troop', 'Event', 'Status'],
      ...filteredRecords.map((r) => [r.personName, r.troop, r.eventName, r.status]),
    ];

    const csvContent = rows
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'alex-attendance.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setActionNotice('Attendance report exported to Excel (CSV).');
  };

  const handleQrSubmit = (e) => {
    e.preventDefault();
    const cleanName = qrInputValue.trim();
    if (!cleanName) return;

    const activeEventObj =
      EVENTS_LIST.find((ev) => ev.id === selectedEvent && ev.id !== 'all') ||
      EVENTS_LIST[1];

    const newEntry = {
      id: Date.now(),
      personName: cleanName,
      troop: 'Scouts',
      eventId: activeEventObj.id,
      eventName: activeEventObj.label,
      status: 'present',
    };

    setRecords((prev) => [newEntry, ...prev]);
    setQrInputValue('');
    setQrModalOpen(false);
    setActionNotice(`Marked ${cleanName} as Present via QR Scanner.`);
  };

  const handleConfirm = () => {
    setCheckedCards({});
    setSelectedEvent('');
    setFilterBy('');
    setSelectedPerson('');
    setQrInputValue('');
    setActionNotice('Attendance selection confirmed.');
  };

  return (
    <section className="attendance-page">
      <div className="attendance-container">
        <h1 className="aa-title">Alex Attendance</h1>

        <div className="aa-actions-row">
          <button
            type="button"
            className="aa-excel-btn"
            onClick={handleExportExcel}
          >
            <img
              src={excelIcon}
              alt=""
              aria-hidden="true"
              className="aa-excel-icon"
            />
            <span className="aa-excel-text">Excel</span>
          </button>

          <button
            type="button"
            className="aa-qr-btn"
            onClick={() => {
              setActionNotice('');
              setQrModalOpen(true);
            }}
          >
            <img
              src={qrIcon}
              alt=""
              aria-hidden="true"
              className="aa-qr-icon"
            />
            <span className="aa-qr-text">QR Scanner</span>
          </button>
        </div>

        <div className="aa-filters-card">
          <div className="aa-filter-box aa-filter-box--event">
            <img
              src={eventFilterIcon}
              alt=""
              aria-hidden="true"
              className="aa-filter-icon aa-filter-icon--event"
            />
            <select
              aria-label="Select Event"
              value={selectedEvent}
              onChange={(e) => {
                setActionNotice('');
                setSelectedEvent(e.target.value);
              }}
              className={`aa-select ${!selectedEvent ? 'is-placeholder' : ''}`}
            >
              <option value="" disabled>
                Select Event
              </option>
              {EVENTS_LIST.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {ev.label}
                </option>
              ))}
            </select>
            <img
              src={chevronDownIcon}
              alt=""
              aria-hidden="true"
              className="aa-chevron-icon"
            />
          </div>

          <div className="aa-filter-box aa-filter-box--filter">
            <img
              src={filterByIcon}
              alt=""
              aria-hidden="true"
              className="aa-filter-icon aa-filter-icon--filter"
            />
            <select
              aria-label="Filter by"
              value={filterBy}
              onChange={(e) => {
                setActionNotice('');
                setFilterBy(e.target.value);
              }}
              className={`aa-select ${!filterBy ? 'is-placeholder' : ''}`}
            >
              <option value="" disabled>
                Filter by
              </option>
              <option value="all">All</option>
              <option value="Cubs">Cubs</option>
              <option value="Scouts">Scouts</option>
              <option value="Venturers">Venturers</option>
              <option value="Rovers">Rovers</option>
              <option value="present">Present</option>
              <option value="late">Late</option>
              <option value="too-late">Too Late</option>
              <option value="absent">Absent</option>
              <option value="excused">Excused</option>
            </select>
            <img
              src={chevronDownIcon}
              alt=""
              aria-hidden="true"
              className="aa-chevron-icon"
            />
          </div>

          <div className="aa-filter-box aa-filter-box--person">
            <img
              src={personFilterIcon}
              alt=""
              aria-hidden="true"
              className="aa-filter-icon aa-filter-icon--person"
            />
            <select
              aria-label="Select Person"
              value={selectedPerson}
              onChange={(e) => {
                setActionNotice('');
                setSelectedPerson(e.target.value);
              }}
              className={`aa-select ${!selectedPerson ? 'is-placeholder' : ''}`}
            >
              <option value="" disabled>
                Select Person
              </option>
              <option value="">All People</option>
              {peopleOptions.map((person) => (
                <option key={person} value={person}>
                  {person}
                </option>
              ))}
            </select>
            <img
              src={chevronDownIcon}
              alt=""
              aria-hidden="true"
              className="aa-chevron-icon"
            />
          </div>
        </div>

        {actionNotice && (
          <p className="aa-notice" role="status">
            {actionNotice}
          </p>
        )}

        <div className="aa-stats-grid">
          {statCards.map((card) => (
            <div key={card.id} className="aa-stat-card">
              <input
                type="checkbox"
                aria-label={`Select ${card.label}`}
                checked={Boolean(checkedCards[card.id])}
                onChange={() => handleToggleCard(card.id)}
                className="aa-stat-checkbox"
              />
              <img
                src={card.icon}
                alt={card.label}
                className={`aa-stat-icon ${card.iconClass}`}
              />
              <span className="aa-stat-value">{card.value}</span>
              <span className="aa-stat-label">{card.label}</span>
            </div>
          ))}
        </div>

        <div className="aa-confirm-area">
          <button
            type="button"
            className="aa-confirm-btn"
            onClick={handleConfirm}
          >
            Confirm
          </button>
        </div>

        {qrModalOpen && (
          <div
            className="aa-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="aa-qr-title"
            onClick={() => setQrModalOpen(false)}
          >
            <div
              className="aa-modal-card"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 id="aa-qr-title" className="aa-modal-title">
                QR Scanner
              </h2>
              <p className="aa-modal-desc">
                Scan a scout QR code or enter member name to mark attendance:
              </p>
              <form onSubmit={handleQrSubmit} className="aa-modal-form">
                <input
                  type="text"
                  value={qrInputValue}
                  onChange={(e) => setQrInputValue(e.target.value)}
                  placeholder="Scout name or QR code..."
                  className="aa-modal-input"
                  autoFocus
                />
                <div className="aa-modal-actions">
                  <button
                    type="button"
                    className="aa-modal-cancel"
                    onClick={() => setQrModalOpen(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="aa-modal-confirm">
                    Mark Present
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default AlexAttendance;