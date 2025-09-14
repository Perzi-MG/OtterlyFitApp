// src/assets/icons/icons.tsx
import Feather from '@expo/vector-icons/Feather';
import AntDesign from '@expo/vector-icons/AntDesign';
import { colors, ColorKeys } from '../colors';
import * as React from "react";
import Svg, { Path, Text, TSpan, SvgProps } from "react-native-svg"; // Importar SvgProps

export const MenuIcon = ({ props, color }: { props?: any, color: ColorKeys }) => (
    <Feather name="menu" size={28} color={colors[color]} {...props} />
);
export const SearchIcon = ({ props, color }: { props?: any, color: ColorKeys }) => (
    <Feather name="search" size={28} color={colors[color]} {...props} />
);
// ... (todos tus otros íconos existentes)
export const MinusIcon = ({ props, color }: { props?: any, color: ColorKeys }) => (
    <Feather name="minus-circle" size={28} color={colors[color]} {...props} />
);
export const PlusIcon = ({ props, color }: { props?: any, color: ColorKeys }) => (
    <Feather name="plus-circle" size={28} color={colors[color]} {...props} />
);
export const CheckIcon = ({ props, color }: { props?: any, color: ColorKeys }) => (
    <Feather name="check-circle" size={28} color={colors[color]} {...props} />
);
export const User = ({ props, color }: { props?: any, color: ColorKeys }) => (
    <Feather name="user" size={28} color={colors[color]} {...props} />
);
export const Person = ({ props, color }: { props?: any, color: ColorKeys }) => (
    <Feather name="users" size={28} color={colors[color]} {...props} />
);
export const ArrowBack = ({ props, color }: { props?: any, color: ColorKeys }) => (
    <Feather name="chevron-left" size={28} color={colors[color]} {...props} />
);
export const Mail = ({ props, color }: { props?: any, color: ColorKeys }) => (
    <Feather name="mail" size={28} color={colors[color]} {...props} />
);
export const Lock = ({ props, color }: { props?: any, color: ColorKeys }) => (
    <Feather name="lock" size={28} color={colors[color]} {...props} />
);
export const Google = ({ props, color }: { props?: any, color: ColorKeys }) => (
    <AntDesign name="google" size={24} color={colors[color]} {...props} />
);
export const Apple = ({ props, color }: { props?: any, color: ColorKeys }) => (
    <AntDesign name="apple" size={24} color={colors[color]} {...props} />
);
export const CloseIcon = ({ props, color }: { props?: any, color: ColorKeys }) => (
    <Feather name="x" size={24} color={colors[color]} {...props} />
);

// --- Componente del Logo (con corrección en la definición de props) ---
// Definimos las props que aceptará nuestro componente Logo
interface LogoProps extends SvgProps {
  width?: number;
  height?: number;
}

export const Logo = ({ width = 100, height = 100, ...rest }: LogoProps) => {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 250 250"
      {...rest} // Usamos 'rest' para pasar cualquier otra prop de SVG
    >
      <Path
        d="M125 234.38c60.39 0 109.38-48.99 109.38-109.38S185.39 15.62 125 15.62 15.62 64.61 15.62 125s48.99 109.38 109.38 109.38Z"
        fill="none"
        stroke="#000"
        strokeMiterlimit={10}
        strokeWidth={10}
      />
      <Path
        d="M87.5 134.38c0-3.45 2.8-6.25 6.25-6.25h12.5M150 128.12h12.5c3.45 0 6.25 2.8 6.25 6.25M125 143.75s12.5 9.38 25 9.38 25-9.38 25-9.38M125 143.75S112.5 153.12 100 153.12s-25-9.37-25-9.37"
        fill="none"
        stroke="#000"
        strokeLinecap="round"
        strokeMiterlimit={10}
        strokeWidth={10}
      />
      <Path
        d="M168.75 112.5a3.12 3.12 0 1 0 0-6.24 3.12 3.12 0 0 0 0 6.24ZM81.25 112.5a3.12 3.12 0 1 0 0-6.24 3.12 3.12 0 0 0 0 6.24Z"
        fill="#000"
      />
      <Path
        d="m109.38 84.38-9.38-12.5c-1.25-2.5-3.75-3.75-6.25-2.5l-9.38 4.38M140.62 84.38l9.38-12.5c1.25-2.5 3.75-3.75 6.25-2.5l9.38 4.38"
        fill="none"
        stroke="#000"
        strokeLinecap="round"
        strokeMiterlimit={10}
        strokeWidth={10}
      />
      <Path
        d="M125 162.5v-18.75m-40.62 12.5 25-50s21.88 50 25 50"
        fill="none"
        stroke="#000"
        strokeLinecap="round"
        strokeMiterlimit={10}
        strokeWidth={10}
      />
      <Path
        d="M84.38 162.5s-6.25-18.75-3.12-28.12 12.5-15.63 12.5-15.63l-9.38 31.25h-3.12Z"
        fill="none"
        stroke="#000"
        strokeLinecap="round"
        strokeMiterlimit={10}
        strokeWidth={10}
      />
      <Path
        d="m165.62 118.75-12.5 15.63s9.37 6.25 12.5 15.62 3.12 28.13-3.12 28.13h-3.13l-9.38-31.25"
        fill="none"
        stroke="#000"
        strokeLinecap="round"
        strokeMiterlimit={10}
        strokeWidth={10}
      />
      <Text
        fill="#000"
        strokeWidth={0.26}
        fontSize={40}
        fontFamily="sans-serif"
        x={26.5}
        y={215}
      >
        <TSpan
          x={26.5}
          y={215}
          fontWeight="bold"
        >
          OtterlyFit
        </TSpan>
      </Text>
    </Svg>
  );
}