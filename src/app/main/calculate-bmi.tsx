// src/app/main/calculate-bmi.tsx
import { View, Text, ScrollView, ActivityIndicator, Pressable } from 'react-native';
import { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { db } from '@/components/Firebase_conts';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import CustomAlert from '@/components/CustomAlert';
import StyledInput from '@/components/StyledInput';
import { LargeButton } from '@/components/LargeButton';
import { CloseIcon } from '@/assets/icons/icons';
import { BlurView } from 'expo-blur';

export default function CalculateBmiScreen() {
  const router = useRouter();
  const { patientId } = useLocalSearchParams<{ patientId: string }>();
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmiResult, setBmiResult] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState<'success' | 'error' | 'info'>('info');

  const showAlert = (message: string, type: 'success' | 'error' | 'info') => {
    setAlertMessage(message);
    setAlertType(type);
    setAlertVisible(true);
  };

  const handleCalculateBmi = () => {
    const h = parseFloat(height.replace(',', '.'));
    const w = parseFloat(weight.replace(',', '.'));

    if (isNaN(h) || isNaN(w) || h <= 0 || w <= 0) {
      showAlert('Por favor, introduce valores válidos.', 'error');
      return;
    }
    const bmi = w / (h * h);
    setBmiResult(bmi);
  };

  const handleSaveBmi = async () => {
    if (!bmiResult || !patientId) {
      showAlert('Primero debes calcular el IMC.', 'error');
      return;
    }

    setLoading(true);
    try {
      const bmiRecord = {
        height: parseFloat(height.replace(',', '.')),
        weight: parseFloat(weight.replace(',', '.')),
        bmi: bmiResult,
        createdAt: serverTimestamp(),
      };

      await addDoc(collection(db, 'patients', patientId, 'bmi_records'), bmiRecord);
      showAlert(`IMC de ${bmiResult.toFixed(2)} guardado.`, 'success');
      
      setTimeout(() => {
        router.back();
      }, 1500);

    } catch (error) {
      console.error("Error saving BMI record: ", error);
      showAlert('No se pudo guardar el registro de IMC.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    // Contenedor que oscurece el fondo
    <View className="flex-1 justify-center items-center bg-black/60">
        <BlurView
            intensity={60}
            tint="light"
            className="w-11/12 rounded-3xl overflow-hidden border border-white/40"
        >
            <ScrollView contentContainerStyle={{ padding: 20 }}>
                <View className="flex-row justify-between items-center mb-4">
                    <Text className="text-3xl text-gray-800 font-bold">Calcular IMC</Text>
                    <Pressable onPress={() => router.back()} className="p-2">
                        <CloseIcon color="brandBlack" />
                    </Pressable>
                </View>

                <StyledInput placeholder="Altura (m)" value={height} onChangeText={setHeight} keyboardType="numeric" />
                <StyledInput placeholder="Peso (kg)" value={weight} onChangeText={setWeight} keyboardType="numeric" />
                
                <View className="my-2">
                    <LargeButton color="blue" type="press" onPress={handleCalculateBmi}>
                        <Text className="text-white font-semibold text-xl">Calcular</Text>
                    </LargeButton>
                </View>

                {bmiResult !== null && (
                    <View className="mt-4 items-center">
                        <Text className="text-gray-700 text-lg">Resultado:</Text>
                        <Text className="text-5xl font-bold text-blue my-2">{bmiResult.toFixed(2)}</Text>
                        <LargeButton color="blue" type="press" onPress={handleSaveBmi} disabled={loading}>
                            {loading ? <ActivityIndicator color="#fff" /> : <Text className="text-white font-semibold text-xl">Guardar IMC</Text>}
                        </LargeButton>
                    </View>
                )}
            </ScrollView>
        </BlurView>
        <CustomAlert
            isVisible={alertVisible}
            message={alertMessage}
            type={alertType}
            onClose={() => setAlertVisible(false)}
        />
    </View>
  );
}