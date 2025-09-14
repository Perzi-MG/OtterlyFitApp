// src/app/main/add-appointment.tsx
import { View } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import CustomAlert from '@/components/CustomAlert';
import { useState } from 'react';
import AppointmentForm from '@/components/AppointmentForm';

export default function AddAppointmentModal() {
  const router = useRouter();
  const params = useLocalSearchParams<{ patientId?: string, patientName?: string }>();
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState<'success' | 'error' | 'info'>('info');

  const showAlert = (message: string, type: 'success' | 'error' | 'info') => {
    setAlertMessage(message);
    setAlertType(type);
    setAlertVisible(true);
  };

  const handleSaveSuccess = (message: string) => {
    showAlert(message, 'success');
    setTimeout(() => {
      router.back();
    }, 1500);
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <View className="flex-1 justify-center items-center bg-black/60">
      <AppointmentForm 
        onSaveSuccess={handleSaveSuccess} 
        onCancel={handleCancel}
        patientId={params.patientId}
        patientName={params.patientName}
      />
      
      <CustomAlert
        isVisible={alertVisible}
        message={alertMessage}
        type={alertType}
        onClose={() => setAlertVisible(false)}
      />
    </View>
  );
}