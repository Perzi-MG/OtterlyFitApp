// src/components/AppointmentForm.tsx
import { View, Text, ScrollView, ActivityIndicator, Pressable, FlatList, Modal } from 'react-native';
import { useState, useEffect } from 'react';
import { Calendar } from 'react-native-calendars';
import { useAuth } from '@/components/AuthContext';
import { db } from '@/components/Firebase_conts';
import { collection, addDoc, serverTimestamp, query, where, getDocs } from 'firebase/firestore';
import StyledInput from '@/components/StyledInput';
import { LargeButton } from '@/components/LargeButton';
import { CloseIcon, CheckIcon } from '@/assets/icons/icons';
import { colors } from '@/assets/colors';
import { BlurView } from 'expo-blur';
import CustomAlert from './CustomAlert';
import Feather from '@expo/vector-icons/Feather';

// Componente para los bloques de hora
const TimeSlotPicker = ({ selectedTime, onSelectTime }: { selectedTime: string, onSelectTime: (time: string) => void }) => {
    const times = ['09:00 AM', '10:30 AM', '12:00 PM', '02:00 PM', '03:30 PM', '05:00 PM'];
    return (
        <View className="flex-row flex-wrap justify-center gap-3 mt-4">
            {times.map(time => {
                const isSelected = selectedTime === time;
                return (
                    <Pressable 
                        key={time} 
                        onPress={() => onSelectTime(time)}
                        className={`px-4 py-3 rounded-full ${isSelected ? 'bg-blue' : 'bg-white/50'}`}
                    >
                        <Text className={`font-semibold ${isSelected ? 'text-white' : 'text-gray-800'}`}>
                            {time}
                        </Text>
                    </Pressable>
                );
            })}
        </View>
    );
};

// Componente para cada item en la lista de pacientes
const PatientListItem = ({ item, isSelected, onPress }: { item: any, isSelected: boolean, onPress: () => void }) => (
    <Pressable 
        onPress={onPress}
        className="flex-row items-center p-4 border-b border-gray-200/50"
    >
        <View className="w-10 h-10 rounded-full bg-blue/30 justify-center items-center mr-4">
            <Text className="text-blue font-bold text-lg">
                {item.full_name.substring(0, 1)}
            </Text>
        </View>
        <Text className="text-gray-800 text-base flex-1">{item.full_name}</Text>
        {isSelected && <CheckIcon color="blue"/>}
    </Pressable>
);

interface AppointmentFormProps {
  onSaveSuccess: (message: string) => void;
  onCancel: () => void;
  patientId?: string;
  patientName?: string;
}

export default function AppointmentForm({ onSaveSuccess, onCancel, patientId: initialPatientId, patientName: initialPatientName }: AppointmentFormProps) {
  const { user } = useAuth();
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [patientId, setPatientId] = useState(initialPatientId);
  const [patientName, setPatientName] = useState(initialPatientName);
  const [allPatients, setAllPatients] = useState<any[]>([]);
  const [isPatientModalVisible, setPatientModalVisible] = useState(false);
  
  // --- LÍNEAS CORREGIDAS ---
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState<'success' | 'error' | 'info'>('info');

  const showAlert = (message: string, type: 'success' | 'error' | 'info') => {
    setAlertMessage(message);
    setAlertType(type);
    setAlertVisible(true);
  };
  // --- FIN DE LA CORRECCIÓN ---

  useEffect(() => {
    const fetchAllPatients = async () => {
        if (!user || initialPatientId) return;
        try {
            const q = query(collection(db, 'patients'), where('nutritionist_id', '==', user.uid));
            const querySnapshot = await getDocs(q);
            const patientsList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setAllPatients(patientsList);
        } catch (error) {
            console.error("Error fetching all patients:", error);
        }
    };
    fetchAllPatients();
  }, [user, initialPatientId]);

  const handleSaveAppointment = async () => {
    if (!user || !selectedDate || !selectedTime) {
      showAlert('Por favor, completa la fecha y la hora.', 'error');
      return;
    }
    setLoading(true);
    try {
      const appointmentData = {
        nutritionist_id: user.uid,
        date: selectedDate,
        time: selectedTime,
        notes: notes,
        createdAt: serverTimestamp(),
        patientId: patientId || null,
        patientName: patientName || 'Cita general',
      };
      await addDoc(collection(db, 'appointments'), appointmentData);
      onSaveSuccess('Cita agregada correctamente.');
    } catch (error) {
      console.error("Error adding appointment: ", error);
      showAlert('No se pudo agregar la cita.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <BlurView intensity={60} tint="light" className="m-5 rounded-3xl overflow-hidden border border-white/40 flex-1">
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-3xl text-gray-800 font-bold">Agregar Cita</Text>
          <Pressable onPress={onCancel} className="p-2"><CloseIcon color="brandBlack" /></Pressable>
        </View>

        {initialPatientId ? (
            <Text className="text-lg text-center text-gray-600 mb-4">Para: {initialPatientName}</Text>
        ) : (
            <View className="mb-4">
                <Text className="text-gray-600 mb-2 ml-2">Paciente</Text>
                <Pressable 
                    onPress={() => setPatientModalVisible(true)}
                    className="bg-white/60 border border-gray-300 rounded-full h-[55px] px-5 flex-row items-center justify-between"
                >
                    <Text className="text-base text-gray-800">{patientName || "Seleccionar un paciente"}</Text>
                    <Feather name="chevron-down" size={22} color={colors.gray} />
                </Pressable>
            </View>
        )}
        
        <View className="bg-white/40 rounded-2xl p-2 border border-white/50 overflow-hidden">
          <Calendar onDayPress={day => setSelectedDate(day.dateString)} markedDates={{ [selectedDate]: { selected: true, selectedColor: colors.blue } }} />
        </View>

        <TimeSlotPicker selectedTime={selectedTime} onSelectTime={setSelectedTime} />

        <View className="mt-5">
            <StyledInput 
                placeholder="Notas de la cita (opcional)"
                value={notes}
                onChangeText={setNotes}
                multiline
                className="h-24 rounded-2xl p-4"
            />
        </View>

        {selectedDate && selectedTime && (
            <View className="bg-blue/20 p-4 rounded-xl my-4">
                <Text className="text-gray-800 font-bold text-center">Confirmar Cita</Text>
                {patientName && <Text className="text-gray-700 text-center mt-1">{patientName}</Text>}
                <Text className="text-gray-700 text-center">{selectedDate} a las {selectedTime}</Text>
            </View>
        )}

        <View className="mt-2">
          <LargeButton color="blue" type="press" onPress={handleSaveAppointment} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text className="text-white font-semibold text-xl">Guardar Cita</Text>}
          </LargeButton>
        </View>
      </ScrollView>

      <Modal
        transparent={true}
        visible={isPatientModalVisible}
        animationType="fade"
        onRequestClose={() => setPatientModalVisible(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/60 p-8">
            <BlurView intensity={60} tint="light" className="w-full rounded-2xl overflow-hidden border border-white/40">
                <View className="p-4 border-b border-gray-200/50">
                    <Text className="text-xl font-bold text-gray-800 text-center">Selecciona un Paciente</Text>
                </View>
                <FlatList
                    data={allPatients}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <PatientListItem 
                            item={item}
                            isSelected={patientId === item.id}
                            onPress={() => {
                                setPatientId(item.id);
                                setPatientName(item.full_name);
                                setPatientModalVisible(false);
                            }}
                        />
                    )}
                    style={{ maxHeight: 300 }}
                />
                <Pressable 
                    onPress={() => setPatientModalVisible(false)}
                    className="p-4 border-t border-gray-200/50"
                >
                    <Text className="text-center text-lg text-aqua font-semibold">Cerrar</Text>
                </Pressable>
            </BlurView>
        </View>
      </Modal>

      <CustomAlert isVisible={alertVisible} message={alertMessage} type={alertType} onClose={() => setAlertVisible(false)} />
    </BlurView>
  );
}