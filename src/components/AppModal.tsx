import React from 'react';
import { Modal, View, StyleSheet, TouchableWithoutFeedback } from 'react-native';

interface AppModalProps {
  isVisible: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const AppModal: React.FC<AppModalProps> = ({ isVisible, onClose, children }) => {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isVisible}
      onRequestClose={onClose} // Handle hardware back button on Android
    >
      <TouchableWithoutFeedback onPress={onClose}> {/* Close modal when tapping outside */}
        <View style={styles.centeredView}>
          <TouchableWithoutFeedback> {/* Prevent closing when tapping on modal content */}
            <View style={styles.modalView}>
              <View style={{ flex: 1, width: '100%' }}>{children}</View> {/* Added wrapper View */}
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)', // Semi-transparent dark background
  },
  modalView: {
    margin: 0, // Remove margin
    backgroundColor: 'transparent', // Make background transparent
    borderRadius: 0, // Remove border radius
    padding: 0, // Remove padding
    alignItems: 'center',
    shadowColor: 'transparent',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
    width: '100%', // Occupy full width
    height: '100%', // Occupy full height
  },
});

export default AppModal;
