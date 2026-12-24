import React, { useState } from 'react';
import './AddMember.css';
import memberBanner from '../assets/add-member-banner.png';
import phoneIcon from '../assets/member-phone-icon.svg';
import locationIcon from '../assets/member-location-icon.svg';
import calendarIcon from '../assets/event-calendar-icon.svg';
import chevronDownIcon from '../assets/event-chevron-down.svg';

const PHONE_FIELDS = ['phoneNumber', 'motherPhone', 'fatherPhone'];

function AddMember() {
  const [formData, setFormData] = useState({
    firstName: '',
    secondName: '',
    phoneNumber: '',
    dateOfBirth: '',
    troop: '',
    gender: '',
    notes: '',
    academicGrade: '',
    yearJoined: '',
    region: '',
    hasNeckerchief: false,
    motherPhone: '',
    fatherPhone: '',
  });

  const [statusMessage, setStatusMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    let nextValue = type === 'checkbox' ? checked : value;

    if (PHONE_FIELDS.includes(name)) {
      nextValue = value.replace(/\D/g, '');
    }

    setFormData((prev) => ({
      ...prev,
      [name]: nextValue,
    }));

    if (statusMessage.text) {
      setStatusMessage({ type: '', text: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.firstName.trim() ||
      !formData.secondName.trim() ||
      !formData.dateOfBirth ||
      !formData.troop
    ) {
      setStatusMessage({
        type: 'error',
        text: 'Please fill in all required fields (*).',
      });
      return;
    }

    const addedName = `${formData.firstName.trim()} ${formData.secondName.trim()}`;

    setStatusMessage({
      type: 'success',
      text: `${addedName} has been added successfully!`,
    });

    setFormData({
      firstName: '',
      secondName: '',
      phoneNumber: '',
      dateOfBirth: '',
      troop: '',
      gender: '',
      notes: '',
      academicGrade: '',
      yearJoined: '',
      region: '',
      hasNeckerchief: false,
      motherPhone: '',
      fatherPhone: '',
    });
  };

  return (
    <section className="add-member-page">
      <header className="am-hero-banner">
        <img
          src={memberBanner}
          alt="Add Member"
          className="am-hero-banner-img"
        />
        <div className="am-hero-banner-overlay">
          <h1 className="am-hero-banner-title">Add Member</h1>
          <p className="am-hero-banner-subtitle">Welcome a new scout to the team</p>
        </div>
      </header>

      <div className="add-member-container">
        <form className="am-form" onSubmit={handleSubmit} noValidate>
          <div className="am-columns">
            <div className="am-column am-column--left">
              <div className="am-section am-section--basic">
                <h2 className="am-section-title">BASIC INFORMATION</h2>

                <div className="am-fields-list">
                  <div className="am-input-box">
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First Name*"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="am-input"
                      required
                    />
                  </div>

                  <div className="am-input-box">
                    <input
                      type="text"
                      name="secondName"
                      placeholder="Second Name*"
                      value={formData.secondName}
                      onChange={handleChange}
                      className="am-input"
                      required
                    />
                  </div>

                  <div className="am-input-box am-input-box--with-left-icon">
                    <img
                      src={phoneIcon}
                      alt=""
                      aria-hidden="true"
                      className="am-left-icon am-phone-icon"
                    />
                    <input
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      name="phoneNumber"
                      placeholder="Phone Number"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      className="am-input"
                    />
                  </div>

                  <div className="am-input-box am-input-box--date">
                    <input
                      type="date"
                      name="dateOfBirth"
                      value={formData.dateOfBirth}
                      onChange={handleChange}
                      aria-label="Date of Birth*"
                      className={`am-input am-date-input ${
                        !formData.dateOfBirth ? 'is-empty' : ''
                      }`}
                      required
                    />
                    {!formData.dateOfBirth && (
                      <span className="am-date-placeholder">Date of Birth*</span>
                    )}
                    <img
                      src={calendarIcon}
                      alt=""
                      aria-hidden="true"
                      className="am-right-icon am-calendar-icon"
                    />
                  </div>

                  <div className="am-input-box am-input-box--select">
                    <select
                      name="troop"
                      value={formData.troop}
                      onChange={handleChange}
                      className={`am-select ${!formData.troop ? 'is-placeholder' : ''}`}
                      required
                    >
                      <option value="" disabled>
                        Troop*
                      </option>
                      <option value="cubs">Cubs</option>
                      <option value="scouts">Scouts</option>
                      <option value="venturers">Venturers</option>
                      <option value="rovers">Rovers</option>
                    </select>
                    <img
                      src={chevronDownIcon}
                      alt=""
                      aria-hidden="true"
                      className="am-right-icon am-chevron-icon"
                    />
                  </div>

                  <div className="am-input-box am-input-box--select">
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      className={`am-select ${!formData.gender ? 'is-placeholder' : ''}`}
                    >
                      <option value="" disabled>
                        Gender
                      </option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                    <img
                      src={chevronDownIcon}
                      alt=""
                      aria-hidden="true"
                      className="am-right-icon am-chevron-icon"
                    />
                  </div>
                </div>
              </div>

              <div className="am-section am-section--notes">
                <h2 className="am-section-title">NOTES</h2>
                <div className="am-input-box">
                  <input
                    type="text"
                    name="notes"
                    placeholder="Notes"
                    value={formData.notes}
                    onChange={handleChange}
                    className="am-input"
                  />
                </div>
              </div>
            </div>

            <div className="am-column am-column--right">
              <div className="am-section am-section--scout">
                <h2 className="am-section-title">SCOUT DETAILS</h2>

                <div className="am-fields-list">
                  <div className="am-input-box am-input-box--select">
                    <select
                      name="academicGrade"
                      value={formData.academicGrade}
                      onChange={handleChange}
                      className={`am-select ${
                        !formData.academicGrade ? 'is-placeholder' : ''
                      }`}
                    >
                      <option value="" disabled>
                        Academic Grade
                      </option>
                      <option value="primary">Primary</option>
                      <option value="preparatory">Preparatory</option>
                      <option value="secondary">Secondary</option>
                      <option value="university">University</option>
                      <option value="graduated">Graduated</option>
                    </select>
                    <img
                      src={chevronDownIcon}
                      alt=""
                      aria-hidden="true"
                      className="am-right-icon am-chevron-icon"
                    />
                  </div>

                  <div className="am-input-box">
                    <input
                      type="text"
                      name="yearJoined"
                      placeholder="Year Joined"
                      value={formData.yearJoined}
                      onChange={handleChange}
                      className="am-input"
                    />
                  </div>

                  <div className="am-input-box am-input-box--with-left-icon">
                    <img
                      src={locationIcon}
                      alt=""
                      aria-hidden="true"
                      className="am-left-icon am-location-icon"
                    />
                    <input
                      type="text"
                      name="region"
                      placeholder="Region"
                      value={formData.region}
                      onChange={handleChange}
                      className="am-input"
                    />
                  </div>

                  <label className="am-checkbox-row">
                    <input
                      type="checkbox"
                      name="hasNeckerchief"
                      checked={formData.hasNeckerchief}
                      onChange={handleChange}
                      className="am-checkbox"
                    />
                    <span className="am-checkbox-label">Has Neckerchief</span>
                  </label>
                </div>
              </div>

              <div className="am-section am-section--contact">
                <h2 className="am-section-title">CONTACT INFORMATION</h2>

                <div className="am-fields-list">
                  <div className="am-input-box am-input-box--with-left-icon">
                    <img
                      src={phoneIcon}
                      alt=""
                      aria-hidden="true"
                      className="am-left-icon am-phone-icon"
                    />
                    <input
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      name="motherPhone"
                      placeholder="Mother's Phone"
                      value={formData.motherPhone}
                      onChange={handleChange}
                      className="am-input"
                    />
                  </div>

                  <div className="am-input-box am-input-box--with-left-icon">
                    <img
                      src={phoneIcon}
                      alt=""
                      aria-hidden="true"
                      className="am-left-icon am-phone-icon"
                    />
                    <input
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      name="fatherPhone"
                      placeholder="Father's Phone"
                      value={formData.fatherPhone}
                      onChange={handleChange}
                      className="am-input"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="am-submit-area">
            <button type="submit" className="am-submit-btn">
              Add Member
            </button>

            {statusMessage.text && (
              <p
                className={`am-status-msg ${
                  statusMessage.type === 'success'
                    ? 'am-status-msg--success'
                    : 'am-status-msg--error'
                }`}
                role="status"
              >
                {statusMessage.text}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

export default AddMember;