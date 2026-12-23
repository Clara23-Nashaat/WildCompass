import React, { useEffect, useMemo, useState } from 'react';
import './AlexAttendance.css';
import excelIcon from '../assets/attendance-excel-icon.svg';
import qrIcon from '../assets/attendance-qr-icon.svg';
import addDayIcon from '../assets/attendance-add-day.svg';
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
import fireTaskIcon from '../assets/task-fire-lighting.svg';
import tentTaskIcon from '../assets/task-tent-setup.svg';
import knotTaskIcon from '../assets/task-knot-tying.svg';
import cookingTaskIcon from '../assets/task-cooking-duty.svg';
import firstAidTaskIcon from '../assets/task-first-aid.svg';

const EVENTS_LIST = [
  { id: 'all', label: 'All Events' },
  { id: 'friday-troop', label: 'Friday Troop Meeting' },
  { id: 'wadi-degla-camp', label: 'Wadi Degla Day Camp' },
  { id: 'first-aid-workshop', label: 'First Aid Workshop' },
];

const INITIAL_DAYS = [
  { id: 'day-1', label: 'Day 1 _ Fri 25' },
  { id: 'day-2', label: 'Day 2 _ Sat 26' },
  { id: 'day-3', label: 'Day 3 _ Sun 27' },
  { id: 'all-days-matrix', label: 'All Days Matrix', isMatrix: true },
];

const SCOUT_TASKS = [
  { id: 'fire-lighting', label: 'Fire Lighting', icon: fireTaskIcon },
  { id: 'tent-setup', label: 'Tent Setup', icon: tentTaskIcon },
  { id: 'knot-tying', label: 'Knot Tying', icon: knotTaskIcon },
  { id: 'cooking-duty', label: 'Cooking Duty', icon: cookingTaskIcon },
  { id: 'first-aid', label: 'First Aid', icon: firstAidTaskIcon },
];

const INITIAL_RECORDS = [
  {
    id: 1,
    dayId: 'day-1',
    personName: 'Omar Hassan',
    troop: 'Scouts',
    eventId: 'friday-troop',
    eventName: 'Friday Troop Meeting',
    status: 'present',
  },
  {
    id: 2,
    dayId: 'day-1',
    personName: 'Salma Mahmoud',
    troop: 'Scouts',
    eventId: 'friday-troop',
    eventName: 'Friday Troop Meeting',
    status: 'late',
  },
  {
    id: 3,
    dayId: 'day-2',
    personName: 'Youssef Karim',
    troop: 'Cubs',
    eventId: 'wadi-degla-camp',
    eventName: 'Wadi Degla Day Camp',
    status: 'too-late',
  },
  {
    id: 4,
    dayId: 'day-2',
    personName: 'Nour Adel',
    troop: 'Venturers',
    eventId: 'wadi-degla-camp',
    eventName: 'Wadi Degla Day Camp',
    status: 'absent',
  },
  {
    id: 5,
    dayId: 'day-3',
    personName: 'Mostafa Tarek',
    troop: 'Rovers',
    eventId: 'first-aid-workshop',
    eventName: 'First Aid Workshop',
    status: 'excused',
  },
];

function AlexAttendance() {
  const [records, setRecords] = useState(INITIAL_RECORDS);
  const [days, setDays] = useState(INITIAL_DAYS);
  const [activeDayId, setActiveDayId] = useState('day-1');
  const [tasksByDay, setTasksByDay] = useState({
    'day-1': {},
    'day-2': {},
    'day-3': {},
  });

  const [selectedEvent, setSelectedEvent] = useState('');
  const [filterBy, setFilterBy] = useState('');
  const [selectedPerson, setSelectedPerson] = useState('');
  const [checkedCards, setCheckedCards] = useState({});

  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [qrInputValue, setQrInputValue] = useState('');

  const [addDayModalOpen, setAddDayModalOpen] = useState(false);
  const [newDayTitle, setNewDayTitle] = useState('');
  const [newDayDate, setNewDayDate] = useState('');

  const [actionNotice, setActionNotice] = useState('');

  const isMatrixView = activeDayId === 'all-days-matrix';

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

  const handleToggleTask = (taskId) => {
    if (isMatrixView) return;
    setActionNotice('');
    setTasksByDay((prev) => {
      const currentDayTasks = prev[activeDayId] || {};
      return {
        ...prev,
        [activeDayId]: {
          ...currentDayTasks,
          [taskId]: !currentDayTasks[taskId],
        },
      };
    });
  };

  const handleAddDaySubmit = (e) => {
    e.preventDefault();
    const regularDaysCount = days.filter((d) => !d.isMatrix).length;
    const nextNum = regularDaysCount + 1;
    const cleanTitle = newDayTitle.trim() || `Day ${nextNum}`;
    const label = newDayDate.trim() ? `${cleanTitle} _ ${newDayDate.trim()}` : cleanTitle;
    const newDayId = `day-${Date.now()}`;

    setDays((prev) => {
      const matrixTab = prev.find((d) => d.isMatrix);
      const regularTabs = prev.filter((d) => !d.isMatrix);
      const nextTabs = [...regularTabs, { id: newDayId, label }];
      return matrixTab ? [...nextTabs, matrixTab] : nextTabs;
    });

    setTasksByDay((prev) => ({ ...prev, [newDayId]: {} }));
    setActiveDayId(newDayId);
    setNewDayTitle('');
    setNewDayDate('');
    setAddDayModalOpen(false);
    setActionNotice(`Added ${label}.`);
  };

  const peopleOptions = useMemo(() => {
    return Array.from(new Set(records.map((item) => item.personName)));
  }, [records]);

  const filteredRecords = useMemo(() => {
    return records.filter((item) => {
      const matchesDay = isMatrixView || item.dayId === activeDayId;
      const matchesEvent =
        !selectedEvent || selectedEvent === 'all' || item.eventId === selectedEvent;
      const matchesPerson = !selectedPerson || item.personName === selectedPerson;
      const matchesFilter =
        !filterBy ||
        filterBy === 'all' ||
        item.troop.toLowerCase() === filterBy.toLowerCase() ||
        item.status === filterBy;
      return matchesDay && matchesEvent && matchesPerson && matchesFilter;
    });
  }, [records, activeDayId, isMatrixView, selectedEvent, filterBy, selectedPerson]);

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
      value: `${stats.rate}%`,
      icon: rateIcon,
      iconClass: 'aa-stat-icon--rate',
    },
  ];

  const matrixRows = useMemo(() => {
    const regularDays = days.filter((d) => !d.isMatrix);
    return regularDays.map((day) => {
      const dayRecords = records.filter((r) => r.dayId === day.id);
      const presentCount = dayRecords.filter((r) => r.status === 'present').length;
      const completedTasks = SCOUT_TASKS.filter(
        (task) => tasksByDay[day.id]?.[task.id]
      ).length;
      return {
        id: day.id,
        label: day.label,
        total: dayRecords.length,
        present: presentCount,
        tasksCompleted: `${completedTasks}/${SCOUT_TASKS.length}`,
      };
    });
  }, [days, records, tasksByDay]);

  const handleExportExcel = () => {
    const rows = [
      ['Day', 'Member Name', 'Troop', 'Event', 'Status'],
      ...filteredRecords.map((r) => [
        r.dayId,
        r.personName,
        r.troop,
        r.eventName,
        r.status,
      ]),
    ];

    const csvContent = rows
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `alex-attendance-${activeDayId}.csv`);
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

    const targetDayId = isMatrixView ? days[0]?.id || 'day-1' : activeDayId;
    const activeEventObj =
      EVENTS_LIST.find((ev) => ev.id === selectedEvent && ev.id !== 'all') ||
      EVENTS_LIST[1];

    const newEntry = {
      id: Date.now(),
      dayId: targetDayId,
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
    const confirmedPerson = selectedPerson;

    setCheckedCards({});
    if (!isMatrixView) {
      setTasksByDay((prev) => ({
        ...prev,
        [activeDayId]: {},
      }));
    }
    setSelectedPerson('');
    setQrInputValue('');
    setActionNotice(
      confirmedPerson
        ? `Saved for ${confirmedPerson}! Ready for the next scout.`
        : 'Saved! Ready for the next scout.'
    );
  };

  const activeDayTasks = tasksByDay[activeDayId] || {};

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

        <div className="aa-days-row">
          <div className="aa-days-bar" role="tablist" aria-label="Attendance Days">
            {days.map((day) => (
              <button
                key={day.id}
                type="button"
                role="tab"
                aria-selected={activeDayId === day.id}
                className={`aa-day-tab ${activeDayId === day.id ? 'is-active' : ''}`}
                onClick={() => {
                  setActionNotice('');
                  setActiveDayId(day.id);
                }}
              >
                {day.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="aa-add-day-btn"
            onClick={() => {
              setActionNotice('');
              setAddDayModalOpen(true);
            }}
          >
            <img
              src={addDayIcon}
              alt=""
              aria-hidden="true"
              className="aa-add-day-icon"
            />
            <span>Add Day</span>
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

        {isMatrixView ? (
          <section className="aa-tasks-section" aria-label="All Days Matrix">
            <h2 className="aa-tasks-title">All Days Matrix</h2>
            <div className="aa-tasks-list">
              {matrixRows.map((row) => (
                <div key={row.id} className="aa-task-row">
                  <span className="aa-task-label">{row.label}</span>
                  <span className="aa-task-label">
                    Present: {row.present}/{row.total}
                  </span>
                  <span className="aa-task-label">Tasks: {row.tasksCompleted}</span>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <section className="aa-tasks-section" aria-label="Scout Tasks">
            <h2 className="aa-tasks-title">Scout Tasks</h2>
            <div className="aa-tasks-list">
              {SCOUT_TASKS.map((task) => (
                <label key={task.id} className="aa-task-row">
                  <input
                    type="checkbox"
                    className="aa-task-checkbox"
                    checked={Boolean(activeDayTasks[task.id])}
                    onChange={() => handleToggleTask(task.id)}
                  />
                  <img
                    src={task.icon}
                    alt=""
                    aria-hidden="true"
                    className="aa-task-icon"
                  />
                  <span className="aa-task-label">{task.label}</span>
                </label>
              ))}
            </div>
          </section>
        )}

        <div className="aa-confirm-area">
          {actionNotice ? (
            <p className="aa-notice" role="status">
              {actionNotice}
            </p>
          ) : (
            <span />
          )}

          <button
            type="button"
            className="aa-confirm-btn"
            onClick={handleConfirm}
          >
            Confirm
          </button>
        </div>

        {addDayModalOpen && (
          <div
            className="aa-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="aa-add-day-title"
            onClick={() => setAddDayModalOpen(false)}
          >
            <div
              className="aa-modal-card"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 id="aa-add-day-title" className="aa-modal-title">
                Add Day
              </h2>
              <p className="aa-modal-desc">
                Enter day label and optional date to add a new attendance tab:
              </p>
              <form onSubmit={handleAddDaySubmit} className="aa-modal-form">
                <input
                  type="text"
                  value={newDayTitle}
                  onChange={(e) => setNewDayTitle(e.target.value)}
                  placeholder="e.g. Day 4"
                  className="aa-modal-input"
                  autoFocus
                />
                <input
                  type="text"
                  value={newDayDate}
                  onChange={(e) => setNewDayDate(e.target.value)}
                  placeholder="e.g. Mon 28"
                  className="aa-modal-input"
                />
                <div className="aa-modal-actions">
                  <button
                    type="button"
                    className="aa-modal-cancel"
                    onClick={() => setAddDayModalOpen(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="aa-modal-confirm">
                    Add
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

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