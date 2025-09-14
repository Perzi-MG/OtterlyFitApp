// src/app/main/patient/[id].tsx
import { View, Text, ActivityIndicator, Alert, Pressable, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState, useCallback } from 'react';
import { doc, getDoc, collection, query, orderBy, limit, getDocs, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/components/Firebase_conts';
import { BlurView } from 'expo-blur';
import { useFocusEffect } from '@react-navigation/native';
import { CloseIcon } from '@/assets/icons/icons';
import { LargeButton } from '@/components/LargeButton';
import CustomAlert from '@/components/CustomAlert';
import StyledInput from '@/components/StyledInput';

interface Patient {
  id: string;
  full_name: string;
  email?: string;
}

// --- DEFINICIÓN DE COMPONENTE CORREGIDA ---
// Usamos una interfaz para definir las propiedades de InfoCard, es más claro para TypeScript
interface InfoCardProps {
  children: React.ReactNode;
  title: string;
}

const InfoCard: React.FC<InfoCardProps> = ({ children, title }) => (
    <View className="bg-white/40 rounded-2xl p-4 mb-4 border border-white/50">
        <Text className="text-lg font-semibold text-gray-700 mb-2">{title}</Text>
        {children}
    </View>
);
// --- FIN DE LA CORRECCIÓN ---

export default function PatientDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [lastBmiResult, setLastBmiResult] = useState<number | null>(null);
  const [lastBmiDate, setLastBmiDate] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Lógica para el cálculo de IMC
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmiResult, setBmiResult] = useState<number | null>(null);
  const [bmiLoading, setBmiLoading] = useState(false);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState<'success' | 'error' | 'info'>('info');

  const showAlert = (message: string, type: 'success' | 'error' | 'info') => {
    setAlertMessage(message);
    setAlertType(type);
    setAlertVisible(true);
  };

  const fetchPatientAndBmi = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    try {
      const docRef = doc(db, 'patients', id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setPatient({ id: docSnap.id, ...docSnap.data() } as Patient);
      } else {
        Alert.alert('Error', 'No se encontró al paciente.');
      }

      const bmiCollectionRef = collection(db, 'patients', id, 'bmi_records');
      const q = query(bmiCollectionRef, orderBy('createdAt', 'desc'), limit(1));
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        const bmiData = querySnapshot.docs[0].data();
        setLastBmiResult(bmiData.bmi);
        const date = bmiData.createdAt.toDate();
        setLastBmiDate(date.toLocaleDateString());
      } else {
        setLastBmiResult(null);
        setLastBmiDate(null);
      }

    } catch (error) {
      console.error("Error fetching data: ", error);
      Alert.alert('Error', 'No se pudo cargar la información.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useFocusEffect(
    useCallback(() => {
      fetchPatientAndBmi();
    }, [fetchPatientAndBmi])
  );

  const handleCalculateBmi = () => {
    const h = parseFloat(height.replace(',', '.')); // Reemplaza coma por punto
    const w = parseFloat(weight.replace(',', '.'));

    if (isNaN(h) || isNaN(w) || h <= 0 || w <= 0) {
      showAlert('Por favor, introduce valores válidos.', 'error');
      return;
    }
    const bmi = w / (h * h);
    setBmiResult(bmi);
  };

  const handleSaveBmi = async () => {
    if (!bmiResult || !id) {
      showAlert('Primero debes calcular el IMC.', 'error');
      return;
    }

    setBmiLoading(true);
    try {
      const bmiRecord = {
        height: parseFloat(height.replace(',', '.')),
        weight: parseFloat(weight.replace(',', '.')),
        bmi: bmiResult,
        createdAt: serverTimestamp(),
      };
      await addDoc(collection(db, 'patients', id, 'bmi_records'), bmiRecord);
      showAlert(`IMC de ${bmiResult.toFixed(2)} guardado.`, 'success');
      setBmiResult(null);
      fetchPatientAndBmi(); // Refresca los datos para mostrar el nuevo IMC
    } catch (error) {
      console.error("Error saving BMI record: ", error);
      showAlert('No se pudo guardar el registro de IMC.', 'error');
    } finally {
      setBmiLoading(false);
    }
  };
  
  if (loading) {
     return (
        <View className="flex-1 justify-center items-center bg-black/60">
            <ActivityIndicator size="large" color="#FFFFFF" />
        </View>
     );
  }

  return (
    <View className="flex-1 justify-end bg-black/60">
      <BlurView intensity={60} tint="light" className="h-[90%] rounded-t-3xl overflow-hidden border-t border-l border-r border-white/40">
        <ScrollView contentContainerStyle={{ padding: 20 }}>
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-3xl text-gray-800 font-bold w-10/12" numberOfLines={2}>{patient?.full_name}</Text>
            <Pressable onPress={() => router.back()} className="p-2">
              <CloseIcon color="brandBlack" />
            </Pressable>
          </View>
          
          <InfoCard title="Información del Paciente">
              <Text className="text-xl text-gray-800">{patient?.email || 'No hay correo registrado'}</Text>
          </InfoCard>

          <InfoCard title="Último IMC Registrado">
              {lastBmiResult !== null ? (
                  <>
                      <Text className="text-3xl font-bold text-gray-800">{lastBmiResult.toFixed(2)}</Text>
                      <Text className="text-gray-600 text-xl">{lastBmiDate}</Text>
                  </>
              ) : (
                  <Text className="text-xl font-bold text-gray-700">No hay registros de IMC</Text>
              )}
          </InfoCard>

          <InfoCard title="Calcular Nuevo IMC">
              <StyledInput placeholder="Altura (m)" value={height} onChangeText={setHeight} keyboardType="numeric" />
              <StyledInput placeholder="Peso (kg)" value={weight} onChangeText={setWeight} keyboardType="numeric" />
              <View className='my-2'>
                <LargeButton color="blue" type="press" onPress={handleCalculateBmi}>
                    <Text className="text-white font-semibold text-xl">Calcular</Text>
                </LargeButton>
              </View>

              {bmiResult !== null && (
                  <View className="mt-4 items-center">
                      <Text className="text-gray-700 text-lg">Resultado:</Text>
                      <Text className="text-5xl font-bold text-blue my-2">{bmiResult.toFixed(2)}</Text>
                      <LargeButton color="blue" type="press" onPress={handleSaveBmi} disabled={bmiLoading}>
                          {bmiLoading ? <ActivityIndicator color="#fff" /> : <Text className="text-white font-semibold text-xl">Guardar IMC</Text>}
                      </LargeButton>
                  </View>
              )}
          </InfoCard>

        </ScrollView>
      </BlurView>
      <CustomAlert isVisible={alertVisible} message={alertMessage} type={alertType} onClose={() => setAlertVisible(false)} />
    </View>
  );
}