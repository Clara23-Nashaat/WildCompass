import React, { useEffect, useState } from 'react';
import './Profile.css';
import permEventIcon from '../assets/perm-event.svg';
import permMembersIcon from '../assets/perm-members.svg';
import permAttendanceIcon from '../assets/perm-attendance.svg';
import compassIcon from '../assets/logo.png';
import roleIcon from '../assets/profile-role.svg';
import groupIcon from '../assets/profile-group.svg';
import calendarIcon from '../assets/profile-calendar.svg';
import eyeOffIcon from '../assets/eye-off.svg';
import lockWhiteIcon from '../assets/lock-white.svg';
import logoutIcon from '../assets/logout-icon.svg';
import profileEditIcon from '../assets/profile-edit-icon.svg';
import {
  getStoredPassword,
  setStoredPassword,
  validatePassword,
} from '../utils/passwordStore';

const INITIAL_PROFILE_DETAILS = {
  fullName: 'Alex Adam',
  phone: '+20 100 123 4567',
  gender: 'Male',
  city: 'Cairo, Egypt',
  dateOfBirth: 'May 14, 1998',
};

const permissionsList = [
  {
    id: 'create-event',
    label: 'Create Event',
    icon: permEventIcon,
    iconWidth: 36,
    iconHeight: 36,
    textWidth: 124,
    fontSize: 20,
  },
  {
    id: 'add-members',
    label: 'Add Members',
    icon: permMembersIcon,
    iconWidth: 38,
    iconHeight: 38,
    textWidth: 135,
    fontSize: 20,
  },
  {
    id: 'take-attendance',
    label: 'Take Attendance',
    icon: permAttendanceIcon,
    iconWidth: 36,
    iconHeight: 36,
    textWidth: 146,
    fontSize: 18,
  },
];

const accountMeta = [
  {
    id: 'email',
    label: 'Email',
    value: 'alexadam@gmail.com',
    icon: compassIcon,
    iconWidth: 52,
    iconHeight: 52,
  },
  {
    id: 'role',
    label: 'Role',
    labelWidth: 54,
    value: 'Group Leader Admin',
    valueWidth: 246,
    icon: roleIcon,
    iconWidth: 44,
    iconHeight: 44,
  },
  {
    id: 'group',
    label: 'Group',
    labelWidth: 76,
    value: 'Scouts',
    valueWidth: 83,
    icon: groupIcon,
    iconWidth: 52,
    iconHeight: 52,
  },
  {
    id: 'member-since',
    label: 'Member Since',
    labelWidth: 176,
    value: 'Oct 1, 2020',
    valueWidth: 137,
    icon: calendarIcon,
    iconWidth: 52,
    iconHeight: 52,
  },
];

function Profile({ onLogout, onCreateEvent, onAddMember, onTakeAttendance }) {
  const [profileDetails, setProfileDetails] = useState(INITIAL_PROFILE_DETAILS);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileSaveNotice, setProfileSaveNotice] = useState('');

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    if (!profileSaveNotice) return;

    const handleClearNotice = (e) => {
      if (e.target.closest('.profile-confirm-btn')) return;
      setProfileSaveNotice('');
    };

    document.addEventListener('pointerdown', handleClearNotice);
    return () => document.removeEventListener('pointerdown', handleClearNotice);
  }, [profileSaveNotice]);

  const handleProfileFieldChange = (field) => (e) => {
    setProfileSaveNotice('');
    setProfileDetails((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handleConfirmProfile = () => {
    setIsEditingProfile(false);
    setProfileSaveNotice('Saved successfully!');
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();

    const savedPassword = getStoredPassword();

    if (!currentPassword.trim() || !newPassword.trim()) {
      setIsError(true);
      setStatusMessage('Please fill in both Current Password* and New Password*.');
      return;
    }

    if (currentPassword !== savedPassword) {
      setIsError(true);
      setStatusMessage('Current password is incorrect.');
      return;
    }

    const validationError = validatePassword(newPassword);
    if (validationError) {
      setIsError(true);
      setStatusMessage(validationError);
      return;
    }

    if (newPassword === currentPassword) {
      setIsError(true);
      setStatusMessage('New password must be different from the current password.');
      return;
    }

    setStoredPassword(newPassword);
    setIsError(false);
    setStatusMessage('Password updated successfully.');
    setCurrentPassword('');
    setNewPassword('');
  };

  const handleForgotPassword = () => {
    setIsError(false);
    setStatusMessage(`Current password hint: ${getStoredPassword()}`);
  };

  const handlePermissionClick = (permId) => {
    if (permId === 'create-event' && onCreateEvent) {
      onCreateEvent();
    } else if (permId === 'add-members' && onAddMember) {
      onAddMember();
    } else if (permId === 'take-attendance' && onTakeAttendance) {
      onTakeAttendance();
    }
  };

  return (
    <section className="profile-page">
      <div className="profile-grid">
        <div className="profile-card profile-card--left">
          <div className="profile-card-header">
            <h1 className="profile-section-title">Profile Details</h1>
            <button
              type="button"
              className="profile-edit-btn"
              onClick={() => {
                setProfileSaveNotice('');
                setIsEditingProfile(true);
              }}
              aria-label="Edit profile details"
              aria-pressed={isEditingProfile}
            >
              <img
                src={profileEditIcon}
                alt=""
                aria-hidden="true"
                width={43}
                height={43}
                className="profile-edit-icon"
              />
            </button>
          </div>

          <div className="profile-fields-row">
            <div className="profile-field-group">
              <label htmlFor="profile-full-name" className="profile-label">
                Full Name
              </label>
              <input
                id="profile-full-name"
                type="text"
                value={profileDetails.fullName}
                onChange={handleProfileFieldChange('fullName')}
                readOnly={!isEditingProfile}
                className={`profile-input profile-input--sm ${
                  isEditingProfile ? 'is-editable' : ''
                }`}
              />
            </div>

            <div className="profile-field-group">
              <label htmlFor="profile-phone" className="profile-label">
                Phone
              </label>
              <input
                id="profile-phone"
                type="text"
                value={profileDetails.phone}
                onChange={handleProfileFieldChange('phone')}
                readOnly={!isEditingProfile}
                className={`profile-input profile-input--sm ${
                  isEditingProfile ? 'is-editable' : ''
                }`}
              />
            </div>
          </div>

          <div className="profile-fields-row">
            <div className="profile-field-group">
              <label htmlFor="profile-gender" className="profile-label">
                Gender
              </label>
              <input
                id="profile-gender"
                type="text"
                value={profileDetails.gender}
                onChange={handleProfileFieldChange('gender')}
                readOnly={!isEditingProfile}
                className={`profile-input profile-input--sm ${
                  isEditingProfile ? 'is-editable' : ''
                }`}
              />
            </div>

            <div className="profile-field-group">
              <label htmlFor="profile-city" className="profile-label">
                City
              </label>
              <input
                id="profile-city"
                type="text"
                value={profileDetails.city}
                onChange={handleProfileFieldChange('city')}
                readOnly={!isEditingProfile}
                className={`profile-input profile-input--sm ${
                  isEditingProfile ? 'is-editable' : ''
                }`}
              />
            </div>
          </div>

          <div className="profile-fields-row profile-fields-row--single">
            <div className="profile-field-group">
              <label htmlFor="profile-dob" className="profile-label">
                Date Of Birth
              </label>
              <input
                id="profile-dob"
                type="text"
                value={profileDetails.dateOfBirth}
                onChange={handleProfileFieldChange('dateOfBirth')}
                readOnly={!isEditingProfile}
                className={`profile-input profile-input--dob ${
                  isEditingProfile ? 'is-editable' : ''
                }`}
              />
            </div>
          </div>

          {(isEditingProfile || profileSaveNotice) && (
            <div className="profile-confirm-row">
              {profileSaveNotice ? (
                <p className="profile-save-notice" role="status">
                  {profileSaveNotice}
                </p>
              ) : (
                <span />
              )}

              {isEditingProfile && (
                <button
                  type="button"
                  className="profile-confirm-btn"
                  onClick={handleConfirmProfile}
                >
                  Confirm
                </button>
              )}
            </div>
          )}

          <div className="profile-permissions">
            <h2 className="profile-section-title profile-permissions-title">
              Permissions
            </h2>
            <div className="profile-badges-wrap">
              {permissionsList.map((perm) => {
                const isActionBadge =
                  perm.id === 'create-event' ||
                  perm.id === 'add-members' ||
                  perm.id === 'take-attendance';

                if (isActionBadge) {
                  return (
                    <button
                      key={perm.id}
                      type="button"
                      className="permission-badge permission-badge--action"
                      onClick={() => handlePermissionClick(perm.id)}
                    >
                      <img
                        src={perm.icon}
                        alt=""
                        aria-hidden="true"
                        width={perm.iconWidth}
                        height={perm.iconHeight}
                        className="permission-badge-icon"
                      />
                      <span
                        className="permission-badge-text"
                        style={{
                          fontSize: `${perm.fontSize}px`,
                        }}
                      >
                        {perm.label}
                      </span>
                    </button>
                  );
                }

                return (
                  <div key={perm.id} className="permission-badge">
                    <img
                      src={perm.icon}
                      alt={perm.label}
                      width={perm.iconWidth}
                      height={perm.iconHeight}
                      className="permission-badge-icon"
                    />
                    <span
                      className="permission-badge-text"
                      style={{
                        fontSize: `${perm.fontSize}px`,
                      }}
                    >
                      {perm.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="profile-card profile-card--right">
          <div className="account-meta-list">
            {accountMeta.map((item) => (
              <div key={item.id} className="account-meta-row">
                <div className="account-meta-icon-box">
                  <img
                    src={item.icon}
                    alt={item.label}
                    width={item.iconWidth}
                    height={item.iconHeight}
                  />
                </div>
                <div className="account-meta-texts">
                  {item.id === 'email' ? (
                    <span className="account-email-text">{item.value}</span>
                  ) : (
                    <>
                      <span className="account-meta-label">{item.label}</span>
                      <span className="account-meta-value">{item.value}</span>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>

          <form className="change-password-section" onSubmit={handlePasswordSubmit}>
            <h2 className="profile-section-title change-password-title">
              Change Password
            </h2>

            <div className="password-input-box">
              <input
                type={showCurrent ? 'text' : 'password'}
                placeholder="Current Password*"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="password-input"
                aria-label="Current Password*"
              />
              <button
                type="button"
                className="eye-toggle-btn"
                onClick={() => setShowCurrent((prev) => !prev)}
                aria-label="Toggle current password visibility"
              >
                <img
                  src={eyeOffIcon}
                  alt=""
                  width={36}
                  height={36}
                  className="eye-icon"
                />
              </button>
            </div>

            <div className="password-input-box">
              <input
                type={showNew ? 'text' : 'password'}
                placeholder="New Password*"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="password-input"
                aria-label="New Password*"
              />
              <button
                type="button"
                className="eye-toggle-btn"
                onClick={() => setShowNew((prev) => !prev)}
                aria-label="Toggle new password visibility"
              >
                <img
                  src={eyeOffIcon}
                  alt=""
                  width={36}
                  height={36}
                  className="eye-icon"
                />
              </button>
            </div>

            <button type="submit" className="change-password-btn">
              <img
                src={lockWhiteIcon}
                alt=""
                width={45}
                height={45}
                className="change-password-lock"
              />
              <span className="change-password-btn-text">Change Password</span>
            </button>

            <button
              type="button"
              className="forgot-password-link"
              onClick={handleForgotPassword}
            >
              Forgot Password?
            </button>

            {statusMessage && (
              <p
                className={`password-status-msg ${
                  isError ? 'password-status-msg--error' : ''
                }`}
                role="status"
              >
                {statusMessage}
              </p>
            )}
          </form>
        </div>
      </div>

      <div className="profile-logout-wrapper">
        <button
          type="button"
          className="logout-btn"
          onClick={() => {
            if (onLogout) onLogout();
          }}
        >
          <img
            src={logoutIcon}
            alt=""
            width={55}
            height={55}
            className="logout-icon"
          />
          <span className="logout-btn-text">Logout</span>
        </button>
      </div>
    </section>
  );
}

export default Profile;