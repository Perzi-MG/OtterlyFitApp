import { useState } from 'react';
import { View } from 'react-native';
import CustomAlert from '@/components/CustomAlert';
import { useAuth } from '@/components/AuthContext';
import { SignupUI } from '@/ui/AuthUI';
import AuthBackground from '@/components/AuthBackground';

export default function SignUpScreen() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState<'success' | 'error' | 'info'>('info');

  const { signUp } = useAuth();

  const showAlert = (message: string, type: 'success' | 'error' | 'info') => {
    setAlertMessage(message);
    setAlertType(type);
    setAlertVisible(true);
  };

  const handleSignUp = async () => {
    if (!firstName || !lastName || !email || !password) {
      showAlert('Por favor, completa todos los campos.', 'error');
      return;
    }
    setLoading(true);
    try {
      // Pasamos los nuevos campos a la función signUp
      await signUp(email, password, firstName, lastName);
      showAlert('¡Registro exitoso!', 'success');
      // El redirect ocurre automáticamente
    } catch (error: any)
    {
      showAlert(error?.message || 'Ocurrió un error inesperado.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthBackground>
        <SignupUI
            firstName={firstName}
            onFirstNameChange={setFirstName}
            lastName={lastName}
            onLastNameChange={setLastName}
            email={email}
            onEmailChange={setEmail}
            password={password}
            onPasswordChange={setPassword}
            loading={loading}
            onSubmit={handleSignUp}
        />
        <CustomAlert
            isVisible={alertVisible}
            message={alertMessage}
            type={alertType}
            onClose={() => setAlertVisible(false)}
        />
    </AuthBackground>
  );
}