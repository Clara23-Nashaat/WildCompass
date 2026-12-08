import { useState } from 'react';
import SignUpScreen from './signupscreen';
import Loginscreen from './LoginScreen';
import ForgotPassword from './forgotpassword';
import VerifyEmail from './VerifyEmail';
function App() {
  const [screen, setScreen] = useState('signup');
  const [email, setEmail] = useState('');
  const [registeredUser, setRegisteredUser] = useState(null);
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