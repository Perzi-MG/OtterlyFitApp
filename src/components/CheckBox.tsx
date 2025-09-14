import { ColorKeys, colors } from "@/assets/colors"
import BouncyCheckbox, { IBouncyCheckboxProps } from "react-native-bouncy-checkbox"

// Combine BouncyCheckbox props with our custom color prop
interface CheckBoxProps extends Omit<IBouncyCheckboxProps, 'fillColor'> {
    color?: ColorKeys;
}

export default function CheckBox({ color = 'aqua', isChecked, onValueChange, ...rest }: CheckBoxProps) {
    // The original component used a custom color key, so we translate it.
    const fillColor = colors[color] || colors.aqua;

    const handlePress = (newValue: boolean) => {
        if (onValueChange) {
            onValueChange(newValue);
        }
    };

    return (
        <BouncyCheckbox
            {...rest}
            isChecked={isChecked}
            onPress={() => handlePress(!isChecked)} // BouncyCheckbox uses onPress, so we adapt it
            fillColor={fillColor}
            innerIconStyle={{ borderRadius: 5, borderColor: fillColor }}
            iconStyle={{ borderRadius: 5 }}
        />
    )
}
