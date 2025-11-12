import React from 'react'
import {View, StyleSheet, FlatList, Text ,TouchableOpacity, Dimensions, Image} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
const {width , height} = Dimensions.get('window')

const Carosel = ({navigation,data}) =>{

    if(data && data.length){
        return(
        <View style={{flex: 1}}>    
            <FlatList 
            keyExtractor = {(item, index) => 'key' + index}
            horizontal
            pagingEnabled
            scrollEnabled
            snapToAlignment = 'center'
            scrollEventThrottle = {10}
            decelerationRate = {"fast"}
            showsHorizontalScrollIndicator = {false}
            data= {data}
            renderItem = {({item}) =>{
                return (   
                    <LinearGradient
                            colors={[ `${item.c1}` , `${item.c2}`]}
                             style={{
                            height: '90%',
                            borderRadius: 20,
                            margin: 8,
                        
                            }}
                    >
                       
                        
                        <View style={styles.cardView}>
                            
                            <Image style={styles.image} source={item.url} />
                            <Text style={styles.text}>{item.title}</Text>
                        </View>
                        
                        
                        </LinearGradient>
                
                
                    ) 
            }}
 
            />
           
        </View>
        )
    }

}

const styles = StyleSheet.create({
    txtview:{
        
    },
    txts:{
        marginLeft: 5,
        fontSize: 25,
    },
    txtad:{
    },
    cardView:{
        flex: 1,
        width: 185,
        height: 105,
        backgroundColor: 'white',
        margin: 5,
        borderRadius: 20,
        shadowColor: '#000',
        
        backgroundColor: 'transparent'
    },
    image:{
        width: 45,
        height:40,
        marginTop: '10%',
        left: '10%'
        
    },
    text:{
        margin: '10%',
        fontSize: 18,
        color: 'white',
    }


})

export default Carosel;