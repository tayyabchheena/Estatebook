import React from 'react';
import { View, Text, SafeAreaView, StyleSheet, FlatList, Image, TouchableOpacity, ScrollView, Dimensions } from 'react-native'
import ProductImageSlider from '../components/ProductImageSlider';
import { Paragraph, Button } from 'react-native-paper';
import { Ionicons, FontAwesome, MaterialCommunityIcons, Entypo } from '@expo/vector-icons';

const {width , height} = Dimensions.get('window');

const PropertyDetail = ({navigation}) => {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator = {false} >
    <View style={styles.container}>           
           <ProductImageSlider />
           <Text style={styles.pname}>Product Title</Text>
           <View style={{flexDirection:'row'}}>
           <FontAwesome name="location-arrow" size={20} color="#8B0000" /> 
           <Text style={{fontSize:15, paddingLeft:7}}>Full Address</Text>
           </View>
           
           <View style={styles.price}>
            <Text style={styles.disprice} > 1000</Text>
           </View>
           <View style={{marginTop:40}}>
            
            <Text style={{fontSize:25, fontWeight:'bold'}}>Facilites</Text>
            
            <View style={{marginTop:20, flexDirection:'row'}}>

            <View style={{flexDirection:'row'}}>
            <Ionicons name="bed" size={24} color="#8B0000" />
            <Text style={styles.ftext}>2 Beds</Text>
            </View>

            <View style={{flexDirection:'row', paddingLeft:40}}>
            <FontAwesome name="bathtub" size={24} color="#8B0000" />
            <Text style={styles.ftext}>2 Bath</Text>
            </View>

            <View style={{flexDirection:'row', paddingLeft:40}}>
            <MaterialCommunityIcons name="floor-plan" size={24} color="#8B0000" />
            <Text style={styles.ftext}>2 Floors</Text>
            </View>
            
            </View>
            <View style={{flexDirection:'row', paddingTop:20}}>
            <Entypo name="resize-full-screen" size={24} color="#8B0000" />
            <Text style={styles.ftext}>3000 Sqr Ft</Text>
            </View>

            </View>
            
            <View style={{ borderBottomColor: 'grey', borderBottomWidth: 1, marginTop:30}}/>
            <Text style={{color:'black', marginTop:10}}>Additional Information</Text>
            <Paragraph style={{color:'grey'}}>React Native is an open-source UI software framework created by Facebook, Inc. It is used to develop applications for Android, Android TV, iOS, macOS, tvOS, Web, Windows and UWP by enabling developers to use the React framework along with native platform capabilities.</Paragraph>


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
                            icon="message" 
                            mode="contained" 
                            >
                            send message
                        </Button>
                    </View>
                </View>


            </View>
       </ScrollView>
    
  );
};

const styles = StyleSheet.create({
    container:{
        padding:'2%',
        bottom:'3%',
        flex:1,
        width: width - 10,
        height: height / 0.7,
        top:'2%'
    },
    icons:{
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        flexDirection:'row',
        justifyContent:'space-between'
    },
    pname:{
        fontSize:30,
        marginTop:20,
    },
    price:{
        marginTop:20
    },
    disprice:{
        fontSize:25,
        fontWeight:'bold',
        color:'#8B0000',
    },
    orignalprice:{
        marginLeft:20,
        textDecorationLine: 'line-through'
    },
    btngroup:{
            flex: 1,
            justifyContent: 'center',
    },
    ftext:{
        fontSize:15,
        color:'black',
        paddingLeft:7
    },
    next_button_view:{
        left: '5%',
        top: '5%'
           
        },
        next_button:{
            width: '97%'
        },
});

export default PropertyDetail;
