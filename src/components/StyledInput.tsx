// src/components/StyledInput.tsx
import React from 'react';
import { View, TextInput } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { colors } from '@/assets/colors';

const StyledInput = React.forwardRef<TextInput, React.ComponentProps<typeof TextInput> & { icon?: React.ReactNode, rightIcon?: React.ReactNode }>(({ icon, rightIcon, ...props }, ref) => (
  <View className="bg-white/60 border border-gray-300 rounded-full h-[55px] px-5 flex-row items-center mb-4">
    {icon}
    <TextInput
      ref={ref}
      className="flex-1 text-base text-gray-800 ml-3"
      placeholderTextColor="#6b7280"
      {...props}
    />
    {rightIcon}
  </View>
));

export default StyledInput;