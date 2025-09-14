import { Pressable, Text } from "react-native";
import { useRouter } from "expo-router";

interface WideButtonProps {
  children: React.ReactNode;
  link: string;
}

export default function WideButton({ children, link }: WideButtonProps) {
  const router = useRouter();

  const handlePress = () => {
    router.push(link);
  };

  return (
    <Pressable
      className="bg-brandBlack rounded-3xl w-full h-[66px] justify-center items-center flex flex-row mt-4 p-3"
      onPress={handlePress}
    >
      {children}
    </Pressable>
  );
}