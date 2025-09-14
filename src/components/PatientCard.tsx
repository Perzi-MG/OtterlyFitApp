import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

// Define the Patient type matching the one in ViewPatientsScreen
interface Patient {
  id: string;
  full_name: string;
  email?: string; // Make optional fields actually optional
  // Add other patient fields if needed for display
}

interface PatientCardProps {
  patient: Patient;
}

export default function PatientCard({ patient }: PatientCardProps) {
  const router = useRouter();

  const handlePress = () => {
    router.push(`/main/patient/${patient.id}`);
  };

  return (
    <Pressable onPress={handlePress}>
      <View className="p-4 m-2 bg-brandBlack rounded-2xl shadow-md">
        <Text className="text-white text-xl font-bold mb-1">{patient.full_name}</Text>
        {patient.email && <Text className="text-lightBlue">{patient.email}</Text>}
      </View>
    </Pressable>
  );
}