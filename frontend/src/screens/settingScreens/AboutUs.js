import React from 'react'
import { Text , View, ImageBackground, StyleSheet, SafeAreaView, ScrollView, Dimensions, Image} from 'react-native';

const {width , height} = Dimensions.get('window');

const AboutUs = () => {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.img1}>
            <Image  source={ require('../../../assets/aboutus_img.png') } />
        </View>
        <Text style={styles.txt}>
        In publishing and graphic design, Lorem ipsum is a placeholder text commonly used to demonstrate the visual form of a document or a typeface without relying on meaningful content. Lorem ipsum may be used as a placeholder before the final copy is available.
        </Text>
        <Text style={styles.title}>Ittilaa.com</Text>
        </SafeAreaView>
    );
};
const styles= StyleSheet.create({
    container:{
        margin:'1%',
        bottom:'3%',
        flex:1,
        width: width - 10,
        height: height / 3.5,
        justifyContent:'center'
        
    },
    img1:{
        alignSelf:'center'
    },
    txt:{
        fontSize:20,
        textAlign:'center',
    },
    title:{
        fontSize:30,
        color:'#8B0000',
        fontWeight:'bold',
        textAlign:'center',
        marginTop:20
    }

});
export default AboutUs
