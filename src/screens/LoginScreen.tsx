// src/screens/LoginScreen.tsx
import { useState } from 'react';
import CustomAlert from '@/components/CustomAlert';
import { useAuth } from '@/components/AuthContext';
import { LoginUI } from '@/ui/AuthUI';
import AuthBackground from '@/components/AuthBackground';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false); // Nuevo estado
  const [loading, setLoading] = useState(false);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState<'success' | 'error' | 'info'>('info');
  const { login } = useAuth();

  const showAlert = (message: string, type: 'success' | 'error' | 'info') => {
    setAlertMessage(message);
    setAlertType(type);
    setAlertVisible(true);
  };

  const handleLogin = async () => {
    if (!email || !password) {
      showAlert('Por favor, ingresa tu email y contraseña.', 'error');
      return;
    }
    setLoading(true);
    try {
      await login(email, password);
    } catch (error: any) {
      console.error(error);
      showAlert(error.message || 'Ocurrió un error inesperado.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthBackground>
      <LoginUI
        email={email}
        password={password}
        loading={loading}
        onEmailChange={setEmail}
        onPasswordChange={setPassword}
        onSubmit={handleLogin}
        rememberMe={rememberMe}
        onRememberMeChange={(isChecked: boolean) => setRememberMe(isChecked)}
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