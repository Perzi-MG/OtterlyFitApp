import { View, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PlanScreen() {
  return (
    <SafeAreaView className="flex-1 bg-brandGray">
      <View className="flex-1 items-center p-4">
        <Text className="text-2xl text-white">Equivalentes</Text>
      </View>
    </SafeAreaView>
  )
}