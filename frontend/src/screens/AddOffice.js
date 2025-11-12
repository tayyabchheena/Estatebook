import React from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity, Image} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { Button,TextInput } from 'react-native-paper';
import AddProperty from './AddProperty';

const {width , height} = Dimensions.get('window');

const AddOffice = ({navigation}) => {
    return (
        
        <View style={styles.container}>
        <ScrollView>
        <View>
            <Text  style={styles.heading}> Add Your Office </Text>
        </View>
        <View style={{
                    left: '5%',
                    marginBottom: 40
                }}> 
                
                <TouchableOpacity
                style={{
                width: '90%',
                height: '10.5%',
                marginTop: 20,
                justifyContent: 'center',
                borderRadius:50,
                borderColor:'grey',
                borderWidth:1,
                
                }}
                >
          <Text style={{fontSize:15, color:'grey', textAlign:'left', marginLeft:13}}>Upload Office Logo</Text>
        </TouchableOpacity>

                    <TextInput
                        mode= 'outlined'
                        placeholder='Office Name'
                        style={{
                            width: '90%',   
                        }}
                        theme={{ colors: { primary: '#21c179',underlineColor:'transparent',}, roundness: 50}}
                        autoCapitalize='none'
                    />

                    <TextInput
                        mode= 'outlined'
                        placeholder='Phone #'
                        style={{
                            width: '90%',   
                        }}
                        theme={{ colors: { primary: '#21c179',underlineColor:'transparent',}, roundness: 50}}
                        autoCapitalize='none'
                    />

                    <TextInput
                        mode= 'outlined'
                        placeholder='Landline #'
                        style={{
                            width: '90%',
                        }}
                        theme={{ colors: { primary: '#21c179',underlineColor:'transparent',}, roundness: 50}}
                        autoCapitalize = 'none'
                        
                        
                    />  

                    <TextInput
                        mode= 'outlined'
                        placeholder=' WhatsApp #'
                        style={{
                            width: '90%',
                        }}
                        theme={{ colors: { primary: '#21c179',underlineColor:'transparent',}, roundness: 50}}
                        autoCapitalize = 'none'
                        
                    />

                    <TextInput
                        mode= 'outlined'
                        placeholder= 'Email'
                        style={{
                            width: '90%',
                        }}
                        theme={{ colors: { primary: '#21c179',underlineColor:'transparent',}, roundness: 50}}
                        autoCapitalize = 'none'
                        
                    />

                    <TextInput
                        mode= 'outlined'
                        placeholder= 'Address'
                        style={{
                            width: '90%',
                        }}
                        theme={{ colors: { primary: '#21c179',underlineColor:'transparent',}, roundness: 50}}
                        autoCapitalize = 'none'
                        
                    />

                    <TextInput
                        mode= 'outlined'
                        placeholder= 'Website'
                        style={{
                            width: '90%',
                        }}
                        theme={{ colors: { primary: '#21c179',underlineColor:'transparent',}, roundness: 50}}
                        autoCapitalize = 'none'
                        
                    />

                </View>
                <View style={styles.next_button_view}>
                    <View style={styles.next_button}>
                        <Button 
                            contentStyle={{
                                padding: 8,
                                borderRadius: 50,
                                backgroundColor: '#8B0000'
                            }} 
                            style={{
                                marginRight: 30,
                                borderRadius: 50
                            }}
                            labelStyle={{
                                fontSize: 15
                            }}
                            icon="plus" 
                            mode="contained" 
                            onPress={() => navigation.replace('AddProperty') }>
                            Add
                        </Button>
                    </View>
                </View>
        </ScrollView>
        </View>
        
    );
};

const styles= StyleSheet.create({

    container:{
        margin:'1%',
        bottom:'3%',
        flex:1,
        top:'7%',
        width: width - 10,
        height: height / 3.5,
    },
    heading:{
        fontSize:40,
        color:'#8B0000',
        fontWeight:'bold',

        },
        next_button_view:{
            left: '5%',
               
            },
            next_button:{
                width: '97%'
            },

});


export default AddOffice;