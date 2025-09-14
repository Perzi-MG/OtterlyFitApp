import { View, Text } from "react-native";

interface CardProps {
    nextAppointmentDate?: string | null;
    nextAppointmentTime?: string | null;
}

export default function Card({ nextAppointmentDate, nextAppointmentTime }: CardProps) {
    return (
        <View className="w-full bg-brandGray rounded-[30px] flex-1 justify-between items-center flex-row p-7">
            <Text className="text-lg text-lightBeige">Próxima Cita</Text>
            <View className="flex flex-col gap-1">
                {nextAppointmentDate && nextAppointmentTime ? (
                    <>
                        <Text className="text-lightBlue font-semibold text-2xl">{nextAppointmentDate}</Text>
                        <Text className="text-lightBlue font-semibold text-2xl">{nextAppointmentTime}</Text>
                    </>
                ) : (
                    <Text className="text-lightBlue font-semibold text-xl">No hay citas próximas</Text>
                )}
            </View>
        </View>
    )
}