
import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

const Otherbuttons = ( {title, onPress} ) => {


    return (
       
        <TouchableOpacity activeOpacity={0.8} style={[styles.button]} onPress={onPress} >
            <Text style={styles.text}>{title}</Text>
        </TouchableOpacity>
 

    )
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: "#879c8080",
        alignItems: 'center',
        paddingVertical: 10,
        borderRadius: 50,
        width:100,
        marginBottom:10

    },
    text: {
        fontSize: 16, color: "white",
        fontFamily:'Lobster Regular'
        
    }

});


export default Otherbuttons;