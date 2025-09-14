import { Pressable, Text } from "react-native";
import { useRouter } from "expo-router";

// Define a more flexible props interface
interface ButtonProps {
    children: React.ReactNode;
    color: "blue" | "transparent-blue" | "transparent-white";
    type: "navigate" | "push" | "back" | "press";
    link?: string; // Make link optional
    onPress?: () => void; // Add onPress handler
    disabled?: boolean; // Add disabled state
}

export function LargeButton({ children, type, link, color, onPress, disabled }: ButtonProps) {
    const router = useRouter();

    let buttonClassName =
        "px-4 py-2 rounded-full w-full h-[66px] justify-center items-center flex flex-row";

    if (color === "transparent-blue") {
        buttonClassName += " bg-transparent border-2 border-blue";
    } else if (color === "transparent-white") {
        buttonClassName += " bg-transparent border-2 border-gray";
    } else if (color === "blue") {
        buttonClassName += " bg-blue";
    }

    // Add opacity for disabled state
    if (disabled) {
        buttonClassName += " opacity-50";
    }

    const handlePress = () => {
        if (disabled) return;

        if (type === "back") {
            router.back();
        } else if (type === "navigate" && link) {
            router.navigate(link);
        } else if (type === "push" && link) {
            router.push(link);
        } else if (type === "press" && onPress) {
            onPress();
        }
    };

    return (
        <Pressable
            className={buttonClassName}
            onPress={handlePress}
            disabled={disabled}
        >
            {children}
        </Pressable>
    );
}
