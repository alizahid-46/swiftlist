import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';
import Child from './child';


const Test = () => {

    const [count, setCount]= useState(0);
    
    

  return (
    <View 
    style={{
      alignItems:'center',
      
    }}>
      <Text style={{ fontSize:30, marginTop:20 }}>props</Text>
      <Text style={{ fontSize:30 }}>{count}</Text>
      
      <Button title='Counter' onPress={()=> setCount(count + 1)} />
        
      <Child />
    </View>
  );
};

export default Test;