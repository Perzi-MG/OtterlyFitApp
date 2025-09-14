
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import AppleHealthKit, { HealthValue, HealthKitPermissions } from 'react-native-health';

const permissions: HealthKitPermissions = {
  permissions: {
    read: [AppleHealthKit.Constants.Permissions.Steps],
    write: [],
  },
};

const StepCountCard = () => {
  const [steps, setSteps] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [isAuthorized, setAuthorized] = useState(false);

  useEffect(() => {
    if (Platform.OS !== 'ios') {
      setError('Esta funcionalildad solo está disponible en iOS.');
      return;
    }

    AppleHealthKit.initHealthKit(permissions, (err: string) => {
      if (err) {
        console.error('[StepCountCard] Error initializing HealthKit:', err);
        setError('Error al inicializar HealthKit.');
        setAuthorized(false);
        return;
      }
      setAuthorized(true);
    });
  }, []);

  useEffect(() => {
    if (!isAuthorized) {
      return;
    }

    const options = {
      date: new Date().toISOString(),
      includeManuallyAdded: false,
    };

    AppleHealthKit.getDailyStepCountSamples(options, (err: string, results: HealthValue[]) => {
      if (err) {
        console.error('[StepCountCard] Error getting daily step count:', err);
        setError('Error al obtener los pasos.');
        return;
      }
      
      const totalSteps = results.reduce((sum, record) => sum + record.value, 0);
      setSteps(totalSteps);
    });
  }, [isAuthorized]);

  if (Platform.OS !== 'ios') {
    return null; // O mostrar un mensaje de no compatibilidad
  }

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Pasos de Hoy</Text>
      {error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : (
        <Text style={styles.stepCount}>{steps.toLocaleString()}</Text>
      )}
      <Text style={styles.source}>Desde Apple Watch</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#555',
  },
  stepCount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007AFF', // Un color azul para destacar
    marginVertical: 8,
  },
  errorText: {
    fontSize: 16,
    color: 'red',
    marginVertical: 8,
  },
  source: {
    fontSize: 12,
    color: '#888',
  },
});

export default StepCountCard;