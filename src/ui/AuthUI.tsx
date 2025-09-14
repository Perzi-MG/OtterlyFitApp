// src/ui/AuthUI.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, Image } from 'react-native';
import { Link } from 'expo-router';
import Feather from '@expo/vector-icons/Feather';
import Svg, { Defs, LinearGradient as SvgGradient, Stop, Text as SvgText } from 'react-native-svg';
import BouncyCheckbox from 'react-native-bouncy-checkbox';

import { colors } from '@/assets/colors';
import { Apple } from '@/assets/icons/icons';
import NewLogo from '@/assets/images/otterlyfit_logo_transparent.png';

// --- Componentes de UI Internos ---

const StyledInput = React.forwardRef<TextInput, React.ComponentProps<typeof TextInput> & { icon?: React.ReactNode, rightIcon?: React.ReactNode }>(({ icon, rightIcon, ...props }, ref) => (
  <View className="bg-white/60 border border-gray-300 rounded-full h-[55px] px-5 flex-row items-center mb-4">
    {icon}
    <TextInput
      ref={ref}
      className="flex-1 text-base text-gray-800 ml-3"
      placeholderTextColor="#6b7280"
      {...props}
    />
    {rightIcon}
  </View>
));

const SocialButton = ({ icon }: { icon: React.ReactNode }) => (
  <Pressable className="w-16 h-16 bg-white/60 border border-gray-300 rounded-full justify-center items-center">
    {icon}
  </Pressable>
);

const OrDivider = () => (
  <View className="flex-row items-center my-4">
    <View className="flex-1 h-px bg-gray-300" />
    <Text className="mx-4 text-gray-500">O inicia sesión con</Text>
    <View className="flex-1 h-px bg-gray-300" />
  </View>
);

// --- LoginUI ---
export const LoginUI: React.FC<any> = ({ email, onEmailChange, password, onPasswordChange, loading, onSubmit, rememberMe, onRememberMeChange }) => {
  const [isPasswordVisible, setPasswordVisible] = useState(false);

  return (
    <View>
      <Image source={NewLogo} className="w-28 h-28 self-center mb-2" resizeMode="contain" />
      <Text className="text-4xl font-bold text-center text-gray-800">Inicia Sesión</Text>
      <Text className="text-center text-gray-500 mb-6">Ingresa tu correo y contraseña</Text>

      <StyledInput
        icon={<Feather name="mail" size={22} color={colors.gray} />}
        placeholder="Correo electrónico"
        value={email}
        onChangeText={onEmailChange}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <StyledInput
        icon={<Feather name="lock" size={22} color={colors.gray} />}
        placeholder="Contraseña"
        value={password}
        onChangeText={onPasswordChange}
        secureTextEntry={!isPasswordVisible}
        rightIcon={
          <Pressable onPress={() => setPasswordVisible(!isPasswordVisible)}>
            <Feather name={isPasswordVisible ? "eye-off" : "eye"} size={22} color={colors.gray} />
          </Pressable>
        }
      />
      
      {/* --- SECCIÓN CORREGIDA --- */}
      <View className="flex-row items-center mb-6 px-2">
        <BouncyCheckbox
          size={22}
          fillColor={colors.gray}
          text="Recordarme"
          iconStyle={{ borderColor: colors.gray, borderRadius: 6 }}
          innerIconStyle={{ borderWidth: 2, borderRadius: 6 }}
          textStyle={{ textDecorationLine: "none", color: '#6b7280', fontSize: 16 }}
          isChecked={rememberMe}
          onPress={onRememberMeChange}
        />
        {/* El Link ahora es flexible y alinea su texto a la derecha */}
        <Link href="/forgot-password" className="flex-1">
          <Text className="text-aqua font-semibold text-base text-right">¿Olvidaste tu contraseña?</Text>
        </Link>
      </View>
      {/* --- FIN SECCIÓN CORREGIDA --- */}

      <Pressable onPress={onSubmit} disabled={loading} className="bg-blue h-[55px] rounded-full justify-center items-center shadow-lg">
        <Text className="text-white text-xl font-semibold">{loading ? 'Iniciando...' : 'Iniciar Sesión'}</Text>
      </Pressable>
      
      <OrDivider />
      
      <View className="flex-row justify-around mb-6">
        <SocialButton icon={<Text className="text-2xl">G</Text>} />
        <SocialButton icon={<Feather name="facebook" size={30} color="#3b5998" />} />
        <SocialButton icon={<Apple color="brandBlack" />} /> 
        <SocialButton icon={<Feather name="phone" size={30} color={colors.gray} />} />
      </View>
      
      <Text className="text-center text-gray-500 text-base">
        ¿No tienes una cuenta? <Link href="/signup" className="text-aqua font-semibold">Regístrate</Link>
      </Text>
    </View>
  );
};

// --- SignupUI (se mantiene igual) ---
const GradientTitle = () => (
    <Svg height="60" width="300" className="self-center">
      <Defs>
        <SvgGradient id="grad" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor={colors.aqua} stopOpacity="1" />
          <Stop offset="1" stopColor={colors.blue} stopOpacity="1" />
        </SvgGradient>
      </Defs>
      <SvgText fill="url(#grad)" fontSize="40" fontWeight="bold" x="150" y="40" textAnchor="middle">
        Regístrate
      </SvgText>
    </Svg>
);
  
export const SignupUI: React.FC<any> = ({ firstName, onFirstNameChange, lastName, onLastNameChange, email, onEmailChange, password, onPasswordChange, loading, onSubmit }) => {
    const [isPasswordVisible, setPasswordVisible] = useState(false);
    
    return (
        <View>
            <Link href="/login" className="absolute top-2 left-2 p-2 z-10"><Feather name="arrow-left" size={28} color={colors.gray} /></Link>
            <View className="self-center -mb-2"><Image source={NewLogo} className="w-20 h-20" resizeMode="contain" /></View>
            <GradientTitle />
            <Text className="text-center text-gray-500 mb-5 -mt-2">
                ¿Ya tienes una cuenta? <Link href="/login" className="text-aqua font-semibold">Inicia Sesión</Link>
            </Text>

            <View className="flex-row" style={{ marginHorizontal: -8 }}>
                <View className="flex-1 px-2"><StyledInput value={firstName} onChangeText={onFirstNameChange} placeholder="Nombre" /></View>
                <View className="flex-1 px-2"><StyledInput value={lastName} onChangeText={onLastNameChange} placeholder="Apellido" /></View>
            </View>

            <StyledInput value={email} onChangeText={onEmailChange} placeholder="Correo electrónico" keyboardType="email-address" autoCapitalize='none' />
            <StyledInput placeholder="Fecha de nacimiento" rightIcon={<Feather name="calendar" size={22} color={colors.gray} />} />
            <StyledInput 
              placeholder="Número de teléfono" 
              keyboardType="phone-pad"
              icon={<View className="flex-row items-center"><Text className="text-xl">🇻🇪</Text><Feather name="chevron-down" size={20} color={colors.gray} /></View>}
            />
            <StyledInput
              placeholder="Crea una contraseña"
              value={password} onChangeText={onPasswordChange} secureTextEntry={!isPasswordVisible}
              rightIcon={
                <Pressable onPress={() => setPasswordVisible(!isPasswordVisible)}>
                  <Feather name={isPasswordVisible ? "eye-off" : "eye"} size={22} color={colors.gray} />
                </Pressable>
              }
            />
            
            <Pressable onPress={onSubmit} disabled={loading} className="bg-blue h-[55px] rounded-full justify-center items-center shadow-lg mt-2">
                <Text className="text-white text-xl font-semibold">{loading ? 'Registrando...' : 'Registrar'}</Text>
            </Pressable>
        </View>
    );
};