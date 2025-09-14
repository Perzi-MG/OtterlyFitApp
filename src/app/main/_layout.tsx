// src/app/main/_layout.tsx
import { Stack } from "expo-router";

export default function MainLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Las pantallas existentes se mantienen igual */}
      <Stack.Screen name="add-appointment" options={{ presentation: 'modal' }} />
      <Stack.Screen name="add-patient" options={{ presentation: 'modal' }} />
      <Stack.Screen name="view-patients" options={{ presentation: 'modal' }} />
      <Stack.Screen name="patient/[id]" options={{ presentation: 'modal' }} />
      
      {/* --- LÍNEA AÑADIDA --- */}
      {/* Le decimos a la ruta de calcular IMC que también sea un modal */}
      <Stack.Screen name="calculate-bmi" options={{ presentation: 'modal' }} />
    </Stack>
  );
}