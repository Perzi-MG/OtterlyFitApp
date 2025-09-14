import { Text, View } from "react-native";
import { RoundedButton } from "./RoundedButton";
import Card from "./Card";
import { LinearGradient } from "expo-linear-gradient";
import { MenuIcon, SearchIcon } from "../assets/icons/icons";
import { useState, useEffect, useCallback } from 'react';
import { db } from '@/components/Firebase_conts';
import { collection, query, where, orderBy, limit, getDocs } from 'firebase/firestore';
import { useAuth } from '@/components/AuthContext';
import { useFocusEffect } from '@react-navigation/native'; // Import useFocusEffect

export default function MainCard({ userName }: { userName?: string | null }) {
    const { user } = useAuth();
    const [nextAppointmentDate, setNextAppointmentDate] = useState<string | null>(null);
    const [nextAppointmentTime, setNextAppointmentTime] = useState<string | null>(null);

    const fetchNextAppointment = useCallback(async () => {
        if (!user) {
            setNextAppointmentDate(null);
            setNextAppointmentTime(null);
            return;
        }

        try {
            const q = query(
                collection(db, 'appointments'),
                where('nutritionist_id', '==', user.uid),
                where('date', '>=', new Date().toISOString().split('T')[0]), // Only future appointments
                orderBy('date'),
                orderBy('time'),
                limit(1)
            );
            const querySnapshot = await getDocs(q);

            if (!querySnapshot.empty) {
                const docData = querySnapshot.docs[0].data();
                setNextAppointmentDate(docData.date);
                setNextAppointmentTime(docData.time);
            } else {
                setNextAppointmentDate(null);
                setNextAppointmentTime(null);
            }
        } catch (error) {
            console.error("Error fetching next appointment: ", error);
            setNextAppointmentDate(null);
            setNextAppointmentTime(null);
        }
    }, [user]); // Depend on user

    useFocusEffect(
        useCallback(() => {
            fetchNextAppointment();
        }, [fetchNextAppointment])
    );

    return (
        <View className="rounded-b-[40px] w-full overflow-hidden">
            <LinearGradient
                colors={['#50CCA6', '#C5C8D9']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{ flex: 1, paddingHorizontal: 20, paddingBottom: 20 }}
            >
                <View className='flex-1 flex-col gap-6 z-20'>
                    <View className='flex flex-row justify-between items-center pt-safe'>
                        <RoundedButton type="back">
                            <MenuIcon color="lightBeige"/>
                        </RoundedButton>
                        <RoundedButton>
                            <Text className="text-lightBlue font-semibold">Foto</Text>
                        </RoundedButton>
                    </View>
                    <View className='flex flex-row justify-between items-center'>
                        <Text className='text-4xl font-light'>
                            Bienvenido
                        </Text>
                        <RoundedButton>
                            <SearchIcon color="lightBlue"/>
                        </RoundedButton>
                    </View>
                    <Text className='text-4xl font-semibold -mt-5'>{userName || 'Usuario'}!</Text>
                    <Card nextAppointmentDate={nextAppointmentDate} nextAppointmentTime={nextAppointmentTime} />
                </View>
            </LinearGradient>
        </View>
    )
}