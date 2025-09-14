import { View, Text, ScrollView, ActivityIndicator, Pressable } from 'react-native';
import { useState } from 'react';
import { db } from '@/components/Firebase_conts';
import { collection, addDoc } from 'firebase/firestore';
import { useAuth } from '@/components/AuthContext';
import { LargeButton } from '@/components/LargeButton';
import CustomAlert from '@/components/CustomAlert';
import { useRouter } from 'expo-router';
import AppBackground from '@/components/AppBackground';
import StyledInput from '@/components/StyledInput';
import { ArrowBack } from '@/assets/icons/icons';

export default function AddPatientScreen() {
  const { user } = useAuth(); // Importado y usado correctamente
  const router = useRouter();
  const [nombreCompleto, setNombreCompleto] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [fechaNacimiento, setFechaNacimiento] = useState('');
  const [sexo, setSexo] = useState('');
  const [estadoCivil, setEstadoCivil] = useState('');
  const [educacion, setEducacion] = useState('');
  const [ocupacion, setOcupacion] = useState('');
  const [direccion, setDireccion] = useState('');
  const [loading, setLoading] = useState(false); // Estado 'loading' añadido
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState<'success' | 'error' | 'info'>('info');

  const showAlert = (message: string, type: 'success' | 'error' | 'info') => {
    setAlertMessage(message);
    setAlertType(type);
    setAlertVisible(true);
  };

  const handleAddPatient = async () => {
    setLoading(true);

    if (!user) {
      showAlert('Debes iniciar sesión para agregar pacientes', 'error');
      setLoading(false);
      return;
    }

    if (!nombreCompleto) {
      showAlert('El nombre completo es obligatorio', 'error');
      setLoading(false);
      return;
    }

    const patientData = {
      nutritionist_id: user.uid,
      full_name: nombreCompleto,
      email,
      phone: telefono,
      birth_date: fechaNacimiento,
      sex: sexo,
      marital_status: estadoCivil,
      education: educacion,
      occupation: ocupacion,
      address: direccion,
      status: 'active',
      created_at: new Date(),
      updated_at: new Date(),
    };

    try {
      await addDoc(collection(db, 'patients'), patientData);
      showAlert('Paciente agregado correctamente', 'success');
      router.back(); // Regresa a la pantalla anterior
    } catch (error) {
      console.error("Error adding document: ", error);
      showAlert('No se pudo agregar el paciente.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppBackground>
      <View className="p-5 flex-row items-center">
        <Pressable onPress={() => router.back()} className="mr-4 p-2">
          <ArrowBack color="brandBlack" />
        </Pressable>
        <Text className="text-3xl text-gray-800 font-bold">Agregar Paciente</Text>
      </View>
      <ScrollView className="flex-1 px-5" contentContainerStyle={{ paddingBottom: 40 }}>
        <StyledInput placeholder="Nombre Completo *" value={nombreCompleto} onChangeText={setNombreCompleto} />
        <StyledInput placeholder="Correo electrónico" value={email} onChangeText={setEmail} keyboardType="email-address" />
        <StyledInput placeholder="Teléfono" value={telefono} onChangeText={setTelefono} keyboardType="phone-pad" />
        <StyledInput placeholder="Fecha de Nacimiento (YYYY-MM-DD)" value={fechaNacimiento} onChangeText={setFechaNacimiento} />
        <StyledInput placeholder="Sexo (F/M/Otro)" value={sexo} onChangeText={setSexo} />
        <StyledInput placeholder="Estado Civil" value={estadoCivil} onChangeText={setEstadoCivil} />
        <StyledInput placeholder="Educación" value={educacion} onChangeText={setEducacion} />
        <StyledInput placeholder="Ocupación" value={ocupacion} onChangeText={setOcupacion} />
        <StyledInput placeholder="Dirección" value={direccion} onChangeText={setDireccion} />

        <View className="mt-4">
          <LargeButton color="blue" type="press" onPress={handleAddPatient} disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className="text-white font-semibold text-xl">Guardar Paciente</Text>
            )}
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