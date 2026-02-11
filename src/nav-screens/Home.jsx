import { View, Text, Button, ImageBackground, TextInput } from 'react-native';
import React from 'react';
import Otherbuttons from '../components/Otherbuttons'




const Home = ({ navigation }) => {

  return (
    <ImageBackground
    source={require('../images/sagebg.jpg')}
      style={{ width: '100%', height: '100%' }}
      resizeMode="cover"
      >
    <View
    style={{
      flex:1,
      marginTop:50,
    }}>
      <Text
      style={{
        textAlign:'center',
        fontSize: 35,
        fontFamily:"Lobster Regular",
        color: '#4d584bff'
      }}>Welcome to Swiftist</Text>
      <View
      style={{flex:1,
        alignItems:'center',
        justifyContent:'center',
      }}>
      <Otherbuttons title=" Sign In " onPress={()=> navigation.navigate('Signin')} />
      <Otherbuttons title=" Sign Up " onPress={()=> navigation.navigate('Signup')}  />
      </View>
    </View>
    </ImageBackground>
  );
};

export default Home;