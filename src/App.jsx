import SafeFireGuide from './academy/SafeFireGuide';
import FireBuilder from './academy/FireBuilder';
import AcademyHome from './academy/AcademyHome';
import { useState } from 'react';
import SignUpScreen from './signupscreen';
import Loginscreen from './LoginScreen';
import ForgotPassword from './forgotpassword';
import VerifyEmail from './VerifyEmail';

function App() {
  const [screen, setScreen] = useState('academy');
  const [email, setEmail] = useState('');
  const [registeredUser, setRegisteredUser] = useState(null);
  const [selectedFire, setSelectedFire] = useState(null);

  if (screen === 'academy') {
    return (
      <AcademyHome
        onSelectPath={(pathId) => {
          if (pathId === 'fire-builder') {
            setScreen('fire-builder');
          } else {
            alert(`Selected path: ${pathId}`);
          }
        }}
        onNavigate={(target) => {
          if (target === 'login') setScreen('login');
        }}
      />
    );
  }

  if (screen === 'fire-builder') {
    return (
      <FireBuilder
        onBackToAcademy={() => setScreen('academy')}
        onSelectFire={(fireItem) => {
          setSelectedFire(fireItem);
          setScreen('safe-fire');
        }}
        onNavigate={(target) => {
          if (target === 'academy') setScreen('academy');
          if (target === 'login') setScreen('login');
        }}
      />
    );
  }

  if (screen === 'safe-fire') {
    return (
      <SafeFireGuide
        selectedFire={selectedFire}
        onBackToFireBuilder={() => setScreen('fire-builder')}
        onBackToAcademy={() => setScreen('academy')}
        onNavigate={(target) => {
          if (target === 'login') setScreen('login');
        }}
      />
    );
  }

  if (screen === 'signup') {
    return (
      <SignUpScreen
        onSwitchToLogin={() => setScreen('login')}
        onAccountCreated={(userData) => {
          setRegisteredUser(userData);
          setEmail(userData.email);
          setScreen('login');
        }}
      />
    );
  }

  if (screen === 'forgot') {
    return (
      <ForgotPassword
        onBackToLogin={() => setScreen('login')}
        onCodeSent={(userEmail) => {
          setEmail(userEmail);
          setScreen('verify');
        }}
      />
    );
  }

  if (screen === 'verify') {
    return (
      <VerifyEmail
        email={email}
        onBackToLogin={() => setScreen('login')}
      />
    );
  }

  return (
    <Loginscreen
      initialEmail={registeredUser?.email || ''}
      onForgotPassword={() => setScreen('forgot')}
      onSwitchToSignUp={() => setScreen('signup')}
    />
  );
}

export default App;