// src/screens/ViewPatientsScreen.tsx
import { View, Text, FlatList, ActivityIndicator, Alert, Pressable, Modal } from 'react-native';
import { useState, useEffect, useCallback } from 'react';
import { db } from '@/components/Firebase_conts';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { useAuth } from '@/components/AuthContext';
import { ArrowBack } from '@/assets/icons/icons';
import { useRouter } from 'expo-router';
import AppBackground from '@/components/AppBackground';
import { BlurView } from 'expo-blur';
import { useFocusEffect } from '@react-navigation/native';
import { LargeButton } from '@/components/LargeButton';

interface Patient {
  id: string;
  full_name: string;
  email: string;
}

const PatientCard = ({ patient }: { patient: Patient }) => {
  return (
    <BlurView intensity={50} tint="light" className="rounded-2xl overflow-hidden border border-white/40 p-4 mb-3">
      <Text className="text-xl font-bold text-gray-800">{patient.full_name}</Text>
      <Text className="text-base text-gray-600 mt-1">{patient.email}</Text>
    </BlurView>
  );
};

const PatientMenu = ({ patient, isVisible, onClose }: { patient: Patient | null, isVisible: boolean, onClose: () => void }) => {
  const router = useRouter();

  if (!patient) {
    return null;
  }

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={isVisible}
      onRequestClose={onClose}
    >
      <BlurView intensity={50} tint="light" className="flex-1 justify-center items-center">
        <View className="bg-white/80 rounded-3xl p-8 w-11/12 border border-white/50">
          <Text className="text-2xl font-bold text-gray-800 mb-6 text-center">Acciones para {patient.full_name}</Text>
          <LargeButton color="blue" type="press" onPress={() => { router.push(`/main/patient/${patient.id}`); onClose(); }}>
            <Text className="text-white font-semibold text-xl">Ver Paciente</Text>
          </LargeButton>
          <Pressable onPress={onClose} className="mt-6">
            <Text className="text-center text-gray-600 text-lg">Cerrar</Text>
          </Pressable>
        </View>
      </BlurView>
    </Modal>
  );
};

export default function ViewPatientsScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [menuVisible, setMenuVisible] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  const handlePatientPress = (patient: Patient) => {
    setSelectedPatient(patient);
    setMenuVisible(true);
  };

  const handleCloseMenu = () => {
    setMenuVisible(false);
    setSelectedPatient(null);
  };

  const fetchPatients = useCallback(async () => {
    if (!user) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const q = query(collection(db, "patients"), where("nutritionist_id", "==", user.uid));
      const querySnapshot = await getDocs(q);
      const patientsData: Patient[] = [];
      querySnapshot.forEach((doc) => {
        patientsData.push({ id: doc.id, ...doc.data() } as Patient);
      });
      setPatients(patientsData);
    } catch (error) {
      console.error("Error fetching patients: ", error);
      Alert.alert('Error', 'No se pudo cargar la lista de pacientes.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  // Usamos useFocusEffect para recargar la lista cada vez que se abre la pantalla
  useFocusEffect(
    useCallback(() => {
      fetchPatients();
    }, [fetchPatients])
  );

  if (loading) {
    return (
      <AppBackground>
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#0D0D0D" />
        </View>
      </AppBackground>
    );
  }

  return (
    <AppBackground>
      <View className="p-5 flex-row items-center">
        <Pressable onPress={() => router.back()} className="mr-4 p-2"><ArrowBack color="brandBlack" /></Pressable>
        <Text className="text-3xl text-gray-800 font-bold">Mis Pacientes</Text>
      </View>
      <FlatList
        data={patients}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
            <Pressable onPress={() => handlePatientPress(item)}>
                <PatientCard patient={item} />
            </Pressable>
        )}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20 }}
        ListEmptyComponent={() => (
          <View className="flex-1 justify-center items-center mt-20">
            <Text className="text-gray-600 text-lg">No tienes pacientes registrados.</Text>
          </View>
        )}
      />
      <PatientMenu
        patient={selectedPatient}
        isVisible={menuVisible}
        onClose={handleCloseMenu}
      />
    </AppBackground>
  );
}