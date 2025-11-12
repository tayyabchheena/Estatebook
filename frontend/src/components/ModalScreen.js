import React, { useState } from 'react';
import { View, Image, StyleSheet, Modal, TouchableOpacity, Text } from 'react-native';

const ModalScreen = ({ navigation }) => {
  const [visible, setVisible] = useState(true);

  const closeModal = () => {
    setVisible(false);
    navigation.navigate('Home');
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={closeModal}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.buttonRow}>
            <TouchableOpacity onPress={() => {
              setVisible(false);
              navigation.navigate('Add Inventory');
            }}>
              <View style={styles.iconBox}>
                <Image
                  source={require('../../assets/b_inventory.png')}
                  style={styles.icon}
                />
                <Text style={styles.txt}>Add Inventory</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => {
              setVisible(false);
              navigation.navigate('Add Property');
            }}>
              <View style={styles.iconBox}>
                <Image
                  source={require('../../assets/b_home.png')}
                  style={styles.icon}
                />
                <Text style={styles.txt}>Add Property</Text>
              </View>
            </TouchableOpacity>
          </View>

          <TouchableOpacity onPress={closeModal}>
            <Text style={styles.closeTxt}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 25,
    width: '80%',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  iconBox: {
    alignItems: 'center',
  },
  icon: {
    width: 50,
    height: 50,
    tintColor: '#8B0000',
  },
  txt: {
    fontSize: 15,
    color: '#8B0000',
    fontWeight: 'bold',
    marginTop: 5,
  },
  closeTxt: {
    marginTop: 20,
    textAlign: 'center',
    color: '#555',
    fontSize: 16,
  },
});

export default ModalScreen;
