import { useFonts } from 'expo-font';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

const Mybuttons = ( {title, onPress} ) => {

    return (

        

        <TouchableOpacity activeOpacity={0.8} style={styles.button} 
        onPress={onPress} >
            <Text style={styles.text}>{title}</Text>
        </TouchableOpacity>


    )
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: "#879c8080",
        alignItems: 'center',
        paddingVertical: 10,
        borderRadius: 20,
        
    },
    text: {
        fontSize: 16, color: "white", 
        fontFamily:"Lobster Regular"
    }

});


export default Mybuttons;