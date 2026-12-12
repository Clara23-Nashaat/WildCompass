import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StatsRow from './components/StatsRow';
import ActivitySection from './components/ActivitySection';
import GearReadiness from './components/GearReadiness';
import Notifications from './components/Notifications';
import Profile from './components/Profile';
import ManagementDashboard from './components/ManagementDashboard';
import CreateEvent from './components/CreateEvent';
import AddMember from './components/AddMember';
import AlexAttendance from './components/AlexAttendance';
import './App.css';

function App() {
  const [activePage, setActivePage] = useState('home');
  const [previousPage, setPreviousPage] = useState('management');

  const openCreateEventFrom = (sourcePage) => {
    setPreviousPage(sourcePage);
    setActivePage('create-event');
  };

  const openAddMemberFrom = (sourcePage) => {
    setPreviousPage(sourcePage);
    setActivePage('add-member');
  };

  const openAlexAttendanceFrom = (sourcePage) => {
    setPreviousPage(sourcePage);
    setActivePage('alex-attendance');
  };

  const handleManagementAction = (actionId) => {
    if (actionId === 'create-event') {
      openCreateEventFrom('management');
    } else if (actionId === 'add-member' || actionId === 'addMember') {
      openAddMemberFrom('management');
    } else if (actionId === 'alex-attendance' || actionId === 'alexAttendance') {
      openAlexAttendanceFrom('management');
    } else {
      console.log('Selected management action:', actionId);
    }
  };

  return (
    <div className="app-container">
      <Navbar
        activePage={activePage}
        onOpenNotifications={() => setActivePage('notifications')}
        onOpenProfile={() => setActivePage('profile')}
        onOpenManagement={() => setActivePage('management')}
        onGoHome={() => setActivePage('home')}
      />

      {activePage === 'notifications' ? (
        <Notifications />
      ) : activePage === 'profile' ? (
        <Profile
          onLogout={() => setActivePage('home')}
          onCreateEvent={() => openCreateEventFrom('profile')}
          onAddMember={() => openAddMemberFrom('profile')}
          onTakeAttendance={() => openAlexAttendanceFrom('profile')}
        />
      ) : activePage === 'management' ? (
        <ManagementDashboard onActionClick={handleManagementAction} />
      ) : activePage === 'create-event' ? (
        <CreateEvent
          onBack={() => setActivePage(previousPage)}
        />
      ) : activePage === 'add-member' ? (
        <AddMember
          onBack={() => setActivePage(previousPage)}
        />
      ) : activePage === 'alex-attendance' ? (
        <AlexAttendance
          onBack={() => setActivePage(previousPage)}
        />
      ) : (
        <>
          <HeroSection />
          <main className="dashboard-content">
            <StatsRow />
            <ActivitySection />
            <GearReadiness />
          </main>
        </>
      )}
    </div>
  );
}

export default App;