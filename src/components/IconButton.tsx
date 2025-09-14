import { Pressable } from "react-native";
import { useRouter } from "expo-router";
import React from "react";

// Se definen las propiedades aquí para mayor claridad y flexibilidad.
interface IconButtonProps {
    children: React.ReactNode;
    type?: "back" | "navigate" | "push" | "press"; // Se añade "press"
    link?: string;
    onPress?: () => void; // Se añade la propiedad onPress
}

export default function IconButton({ children, type, link, onPress }: IconButtonProps) {
    const router = useRouter();

    const handlePress = () => {
        // Si hay una función onPress y el tipo es 'press', se ejecuta.
        if (type === "press" && onPress) {
            onPress();
            return;
        }
        
        // Si no, se ejecutan las acciones de navegación como antes.
        switch (type) {
            case "back":
                router.back();
                break;
            case "navigate":
                if (link) router.navigate(link);
                break;
            case "push":
                if (link) router.push(link);
                break;
            // Si solo se pasa onPress sin un tipo, también funciona
            default:
                if(onPress) onPress();
                break;
        }
    };

    return (
        <Pressable onPress={handlePress}>
            {children}
        </Pressable>
    );
}