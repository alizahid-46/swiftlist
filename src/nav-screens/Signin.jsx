import { View, Text, ImageBackground, TextInput } from 'react-native';
import React, { useState } from 'react';
import Mybuttons from '../components/Mybuttons';
import Passwordinput from '../components/Passwordinput';



const Signin = ({navigation}) => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

    
  return (
    
    <ImageBackground
    source={require('../images/sagebg.jpg')}
      style={{ width: '100%', height: '100%' }}
      resizeMode="cover">
        <View
        style={{
          justifyContent:'center',
          alignItems:'center',
          flex:1,

        }}>
          <Text
          style={{
            fontSize:40,
            fontFamily:'Lobster Regular',
            color:'#4d584bff'
          }}>Sign In</Text>
        </View>
        <View
        style={{
           flex: 2,
              padding: 20,
              gap:20,
              justifyContent: 'center',

        }}>
          <TextInput 
          placeholder="Enter your Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              style={{
                borderWidth: 1,
                height: 50,
                paddingHorizontal: 20,
                borderRadius: 30,
              }}
          />
          <Passwordinput
           placeholder="Enter your Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
           />
          
          <Mybuttons title="Sign In" />
          <Mybuttons title="Back" onPress={()=> navigation.navigate('Home') }/>
        </View>
    </ImageBackground>
  );
};

export default Signin;