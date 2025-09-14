// src/screens/MainScreen.tsx
import { ScrollView, Text, View, ActivityIndicator, Pressable } from 'react-native';
import { useAuth } from '@/components/AuthContext';
import { LargeButton } from '@/components/LargeButton';
import AppBackground from '@/components/AppBackground';
import { BlurView } from 'expo-blur';
import { PlusIcon, CheckIcon, MenuIcon } from '@/assets/icons/icons';
import { useRouter } from 'expo-router';
import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { db } from '@/components/Firebase_conts';
import { collection, query, where, orderBy, limit, getDocs } from 'firebase/firestore';
// --- RUTA DE IMPORTACIÓN CORREGIDA ---
import CustomAlert from '@/components/CustomAlert';

const GlassCard = ({ children }: { children: React.ReactNode }) => (
  <BlurView
    intensity={50}
    tint="light"
    className="rounded-3xl overflow-hidden border border-white/40 p-5 mb-5"
  >
    {children}
  </BlurView>
);

const ActionButton = ({ text, subtext, icon, onPress }: any) => (
  <Pressable onPress={onPress} className="flex-1 items-center">
    <View className="w-16 h-16 bg-white/50 rounded-full justify-center items-center mb-2">
      {icon}
    </View>
    <Text className="text-gray-800 font-bold">{text}</Text>
    <Text className="text-gray-600">{subtext}</Text>
  </Pressable>
);

export default function MainScreen() {
    const { user, userProfile, isLoading, logout } = useAuth();
    const router = useRouter();
    const [nextAppointmentDate, setNextAppointmentDate] = useState<string | null>(null);
    const [nextAppointmentTime, setNextAppointmentTime] = useState<string | null>(null);
    const [nextAppointmentPatient, setNextAppointmentPatient] = useState<string | null>(null);
    
    // Lógica para manejar la alerta en esta pantalla
    const [alertVisible, setAlertVisible] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');
    const [alertType, setAlertType] = useState<'success' | 'error' | 'info'>('info');

    const showAlert = (message: string, type: 'success' | 'error' | 'info') => {
        setAlertMessage(message);
        setAlertType(type);
        setAlertVisible(true);
    };

    const fetchNextAppointment = useCallback(async () => {
        if (!user) return;
        try {
            const q = query(
                collection(db, 'appointments'),
                where('nutritionist_id', '==', user.uid),
                where('date', '>=', new Date().toISOString().split('T')[0]),
                orderBy('date'),
                orderBy('time'),
                limit(1)
            );
            const querySnapshot = await getDocs(q);
            if (!querySnapshot.empty) {
                const docData = querySnapshot.docs[0].data();
                setNextAppointmentDate(docData.date);
                setNextAppointmentTime(docData.time);
                setNextAppointmentPatient(docData.patientName || null);
            } else {
                setNextAppointmentDate(null);
                setNextAppointmentTime(null);
                setNextAppointmentPatient(null);
            }
        } catch (error) {
            console.error("Error fetching next appointment: ", error);
            // Podrías usar la alerta para notificar al usuario de un error de carga
            // showAlert('No se pudieron cargar las citas.', 'error');
        }
    }, [user]);

    useFocusEffect(useCallback(() => { fetchNextAppointment(); }, [fetchNextAppointment]));

    if (isLoading) {
        return (
            <AppBackground>
                <View className='flex-1 justify-center items-center'>
                    <ActivityIndicator size="large" color="#0D0D0D" />
                </View>
            </AppBackground>
        );
    }

    return (
        <AppBackground>
            <ScrollView className='flex-1 p-5'>
                <View className='flex-row justify-between items-center mb-4'>
                    <View>
                        <Text className='text-3xl text-gray-500'>Bienvenido,</Text>
                        <Text className='text-4xl font-bold text-gray-800'>{userProfile?.firstName || 'Usuario'}!</Text>
                    </View>
                    <Pressable><MenuIcon color="brandBlack" /></Pressable>
                </View>

                <GlassCard>
                    <Text className="text-lg font-semibold text-gray-700 mb-2">Próxima Cita</Text>
                    {nextAppointmentDate && nextAppointmentTime ? (
                        <>
                            <Text className="text-3xl font-bold text-gray-800">{nextAppointmentDate}</Text>
                            <Text className="text-gray-600 text-xl">{nextAppointmentTime}</Text>
                            {nextAppointmentPatient && <Text className="text-gray-700 text-lg mt-1">con {nextAppointmentPatient}</Text>}
                        </>
                    ) : (
                        <Text className="text-xl font-bold text-gray-700">No hay citas programadas</Text>
                    )}
                </GlassCard>

                <GlassCard>
                    <View className="flex-row justify-around">
                        <ActionButton text="Agregar" subtext="Cita" icon={<PlusIcon color="brandBlack"/>} onPress={() => router.push('/main/add-appointment')}/>
                        <ActionButton text="Agregar" subtext="Paciente" icon={<PlusIcon color="brandBlack"/>} onPress={() => router.push('/main/add-patient')}/>
                        <ActionButton text="Ver" subtext="Pacientes" icon={<CheckIcon color="brandBlack"/>} onPress={() => router.push('/main/view-patients')}/>
                    </View>
                </GlassCard>
                
                <View className='mt-5'>
                    <LargeButton type='press' onPress={logout} color='transparent-white'>
                        <Text className='text-gray-700 font-semibold text-xl'>Cerrar Sesión</Text>
                    </LargeButton>
                </View>
            </ScrollView>
            <CustomAlert
                isVisible={alertVisible}
                message={alertMessage}
                type={alertType}
                onClose={() => setAlertVisible(false)}
            />
        </AppBackground>
    );
}