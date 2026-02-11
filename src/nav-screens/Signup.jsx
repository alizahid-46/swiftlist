import { View, Text, ImageBackground, TextInput, ScrollView } from 'react-native';
import React, { useState } from 'react';
import Mybuttons from '../components/Mybuttons';
import Otherbuttons from '../components/Otherbuttons';
import Passwordinput from '../components/Passwordinput';

const Signup = ({ navigation }) => {

  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmpassword, setCP] = useState('');


  return (

    <ImageBackground
      source={require('../images/sagebg.jpg')}
      style={{ width: '100%', height: '100%' }}
      resizeMode="cover">
      
      <View
        style={{
          flex:1,
          justifyContent: 'center',
          alignItems: 'center'
        }}>
        <Text
          style={{
            fontSize: 40,
            fontFamily: "Lobster Regular",
            color: '#4d584bff',
          }}>
          Sign Up
        </Text>
      </View>
      <View
        style={{
          
          padding: 20,
          gap: 20,
          marginTop: 10
        }}>
        <TextInput
          placeholder="Enter your Full Name"
          style={{
            borderWidth: 1,
            height: 50,
            paddingHorizontal: 20,
            borderRadius: 30,
          }}
          value={name}
          onChangeText={setName}
        />

        <TextInput
          placeholder="Enter your Email"
          style={{
            borderWidth: 1,
            height: 50,
            paddingHorizontal: 20,
            borderRadius: 30,
          }}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Passwordinput
          placeholder="Enter your Password"
          secureTextEntry
          style={{
            borderWidth: 1,
            height: 50,
            paddingHorizontal: 20,
            borderRadius: 30,
          }}
          value={password}
          onChangeText={setPassword}
        />
        <Passwordinput
          placeholder="Confirm your Password"
          secureTextEntry
          style={{
            borderWidth: 1,
            height: 50,
            paddingHorizontal: 20,
            borderRadius: 30,
          }}
          value={confirmpassword}
          onChangeText={setCP}
        />

        <Mybuttons title="Sign up" />
        <Mybuttons title="Back" onPress={() => navigation.navigate('Home')} />
      </View>
    
</ImageBackground>

  )
};

export default Signup;