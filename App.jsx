
import React from 'react';
import { Button, ImageBackground, Text, TouchableOpacity } from 'react-native'
import { View } from 'react-native';
import Home from './src/nav-screens/Home';
import Signin from './src/nav-screens/Signin';
import Signup from './src/nav-screens/Signup';


import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';




const Stack = createNativeStackNavigator();
  

const App = () => {
  return (
       
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={Home} options={{headerShown: false}}/>
        <Stack.Screen name="Signin" component={Signin} options={{headerShown: false}}/>
        <Stack.Screen name="Signup" component={Signup} options={{headerShown: false}}/>

      </Stack.Navigator>
    </NavigationContainer>
    
    
  );
};

export default App;