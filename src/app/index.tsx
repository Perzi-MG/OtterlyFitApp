import { View, Text, Image, Pressable } from 'react-native';
import { Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

// Usamos el logo a color para una bienvenida más vibrante
import WelcomeLogo from '@/assets/icon-no-text.png';

export default function WelcomeScreen() {
  return (
    <LinearGradient
      colors={['#B4E1FF', '#FFFFFF', '#A0E7E5']}
      style={{ flex: 1 }}
    >
      <SafeAreaView className="flex-1">
        <View className="flex-1 justify-center items-center p-8 -mt-10">
          
          {/* 1. Bloque Superior: Logo y Saludo */}
          <View className="items-center">
            <Image 
              source={WelcomeLogo} 
              className="w-64 h-64"
              resizeMode="contain" 
            />
            <Text className="text-6xl font-bold text-gray-800 mt-2">
              OtterlyFit
            </Text>
            <Text className="text-xl text-gray-500 mt-2">
              Nutriendo tu vida
            </Text>
          </View>

          {/* 2. Bloque Inferior: Botones */}
          <View className="w-full mt-24">
            <View className="mb-5">
              <Link href="/login" asChild>
                <Pressable className="bg-blue h-[55px] rounded-full justify-center items-center shadow-lg border border-white/30">
                  <Text className="text-white text-xl font-semibold">Iniciar Sesión</Text>
                </Pressable>
              </Link>
            </View>
            <View>
              <Link href="/signup" asChild>
                {/* --- BOTÓN CON MARCO BLANCO AÑADIDO --- */}
                <Pressable className="bg-white/30 h-[55px] rounded-full justify-center items-center border-2 border-white">
                  <Text className="text-gray-700 font-semibold text-lg">Regístrate</Text>
                </Pressable>
              </Link>
            </View>
          </View>
          
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}