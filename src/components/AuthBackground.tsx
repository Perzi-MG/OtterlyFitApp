// src/components/AuthBackground.tsx
import React from 'react';
import { View, ScrollView, KeyboardAvoidingView, Platform, SafeAreaView, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

interface AuthBackgroundProps {
  children: React.ReactNode;
}

export default function AuthBackground({ children }: AuthBackgroundProps) {
  return (
    // Degradado ajustado para coincidir con la imagen de referencia
    <LinearGradient
      colors={['#B4E1FF', '#FFFFFF', '#A0E7E5']} // Azul claro -> Blanco -> Verde azulado
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <ScrollView
            contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }}
            keyboardShouldPersistTaps="handled"
          >
            <BlurView 
              intensity={60} // Aumentamos la intensidad para un efecto más marcado
              tint="light"
              style={styles.glassContainer}
            >
              <View style={styles.contentWrapper}>
                {children}
              </View>
            </BlurView>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  glassContainer: {
    borderRadius: 32, // Más redondeado
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    backgroundColor: 'rgba(255, 255, 255, 0.25)', // Ligeramente más opaco
  },
  contentWrapper: {
    padding: 24,
  }
});