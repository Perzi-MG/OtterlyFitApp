import { View } from 'react-native'
import AddCard from './AddCard'
import { CheckIcon, PlusIcon } from '../assets/icons/icons'
import { useRouter } from 'expo-router';

interface AddCardContentItem {
    text1: string;
    text2: string;
    children?: React.ReactNode;
    onPress: () => void; // Add onPress prop
}

export default function MainContent() {
    const router = useRouter();

    const AddCardContents: AddCardContentItem[] = [
        {
            text1: 'Agregar',
            text2: 'Cita',
            children: <PlusIcon color='lightBlue'/>,
            onPress: () => router.navigate('/main/add-appointment') // Navigate to the modal screen
        },
        {
            text1: 'Agregar',
            text2: 'Paciente',
            children: <PlusIcon color='lightBlue'/>,
            onPress: () => router.navigate('/main/add-patient')
        },
        {
            text1: 'Ver',
            text2: 'Pacientes',
            children: <CheckIcon color='lightBlue'/>,
            onPress: () => router.navigate('/main/view-patients')
        }
    ];

    return (
        <View className='flex flex-row justify-between items-center p-4'>
            {AddCardContents.map((item, index) => (
                <AddCard key={index} text1={item.text1} text2={item.text2} onPress={item.onPress}>
                    {item.children}
                </AddCard>
            ))}
        </View>
    )
}
