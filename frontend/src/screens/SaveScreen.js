import React, {useState} from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity, Image, SafeAreaView, ScrollView} from 'react-native';
import { SearchBar } from 'react-native-elements';
import { Card, Button, Icon } from 'react-native-elements';

const {width , height} = Dimensions.get('window')

const SaveScreen = () => {
    const [search, setSearch] = useState('');
    const users = [
        {
          name: 'Brynn',
          des: 'items description here',
          avatar: 'https://uifaces.co/our-content/donated/1H_7AxP0.jpg',
        },
        {
          name: 'Thot leader',
          des: 'items description here',
          avatar:
            'https://images.pexels.com/photos/598745/pexels-photo-598745.jpeg?crop=faces&fit=crop&h=200&w=200&auto=compress&cs=tinysrgb',
        },
        {
          name: 'Jsa',
          des: 'items description here',
          avatar: 'https://uifaces.co/our-content/donated/bUkmHPKs.jpg',
        },
        {
          name: 'Talha concepts',
          des: 'items description here',
          avatar: 'https://randomuser.me/api/portraits/men/4.jpg',
        },
        {
          name: 'Andy vitale',
          des: 'items description here',
          avatar: 'https://uifaces.co/our-content/donated/NY9hnAbp.jpg',
        },
        {
          name: 'Katy friedson',
          des: 'items description here',
          avatar:
            'https://images-na.ssl-images-amazon.com/images/M/MV5BMTgxMTc1MTYzM15BMl5BanBnXkFtZTgwNzI5NjMwOTE@._V1_UY256_CR16,0,172,256_AL_.jpg',
        },
      ];
    return (
        <SafeAreaView style={styles.container}>
            
            <Text style={styles.heading}>Saved Items </Text>
            <ScrollView>
            <View style={styles.Serch_view}>   
                    <SearchBar
                           placeholder="Search Saved Items"
                           containerStyle={styles.search_container}
                           inputContainerStyle={styles.input_search_container}
                           inputStyle={{backgroundColor: 'white', color: 'black'}}
                           autoCapitalize="none"
                           underlineColor="transparent"
                           onChangeText={setSearch}
                        value={search}
                   />
               </View>
            
            <View style={{top: '7%', marginBottom:100}}>
            <Card>
            {users.map((u, i) => {
              return (
                <View key={i} style={styles.user}>
                  <Image
                    style={styles.image}
                    resizeMode="cover"
                    source={{ uri: u.avatar }}
                  />
                  <View style={{flexDirection:'column'}}>
                  <Text style={styles.name}>{u.name}</Text>
                  <Text style={styles.des}>{u.des}</Text>
                  </View>                 
                <TouchableOpacity>
                <Icon
                  name="delete"
                  color="grey"
                  iconStyle={{ left:5}}
                />
                </TouchableOpacity>          
                </View>
              );
            })}
          </Card>
               </View>
               </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container:{
        flex: 1 ,
        top: '5%',
        marginBottom:100
    },
    heading:{
        fontSize:30,
        fontWeight:'bold',
        textAlign:'center',
        color:'#8B0000',
        marginBottom:5
    },
    Serch_view:{
        left: '5%', 
        width: '100%',
        marginTop: '10%'
    },
    search_container:{
        width: '90%',
        padding: 3,
        position: 'absolute',
        flex: 1,
        borderRadius: 50,
        backgroundColor: 'white',
        borderBottomWidth: 0,
        borderTopWidth: 0
    },
    input_search_container:{
        borderRadius: 50,
        backgroundColor: 'white',
    },
    fonts: {
        marginBottom: 8,
      },
      user: {
        flexDirection: 'row',
        marginBottom: 6,
        borderRadius:10
      },
      image: {
        width: 100,
        height: 100,
        marginRight: 10,
      },
      name: {
        fontSize: 20,
        marginTop: 20,
        color:'#8B0000',
        fontWeight:'bold'
        
      },
      des: {
        fontSize: 20,
        marginTop: 10,
      },
});

export default SaveScreen;