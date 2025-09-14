import { TextInput, Pressable, TextInputProps } from 'react-native'
import { useRef } from 'react'

// Extend props to include standard TextInput props like value and onChangeText
interface InputButtonProps extends TextInputProps {
  children?: React.ReactNode;
  placeholder: string;
  secure?: boolean;
}

export default function InputButton({ children, placeholder, secure, value, onChangeText, ...rest }: InputButtonProps) {
  const inputRef = useRef<TextInput>(null);

  return (
    <Pressable
      className='w-full h-[66px] bg-brandBlack rounded-full px-6 flex-row items-center'
      onPress={() => inputRef.current?.focus()}
    >
      {children}
      <TextInput
        secureTextEntry={secure}
        ref={inputRef}
        className='flex-1 text-white ml-4'
        placeholder={placeholder}
        placeholderTextColor='#888'
        value={value}
        onChangeText={onChangeText}
        {...rest} // Pass other text input props
      />
    </Pressable>
  )
}
