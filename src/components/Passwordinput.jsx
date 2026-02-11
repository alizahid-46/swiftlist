import React, { useState } from 'react';
import { Image, StyleSheet, TextInput, TouchableOpacity, View, } from 'react-native';

const Passwordinput = ({
  value,
  onChangeText,
  placeholder = 'Password',
  style,
  secureTextEntry = true,
}) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <View style={[styles.container, style]}>
      <Image source={require("../images/eye.png")} 
        style={styles.icon}/>  
        
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry && !isVisible}
      />

      <TouchableOpacity
        onPress={() => setIsVisible(!isVisible)}
        style={styles.icon}
      >
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 30,
    paddingHorizontal: 12,
    height: 50,
  },

  icon: {
    position:'absolute' ,
    width: 20, 
    height: 20, 
    right:10,
    marginRight: 10, 
    
  },
});


export default Passwordinput;
