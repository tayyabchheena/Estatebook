import React from 'react';
import { View ,Text, Image, ScrollView,SafeAreaView} from 'react-native';
import { TextInput } from 'react-native-paper';

const InviteScreen = () => {
    return (
        <SafeAreaView style={{flex: 1}}>
        <ScrollView style={{flex: 1}}>
        <View style={{flex: 1, marginTop: 85, height: 500}}>
            <Image source={{
                uri: 'https://image.freepik.com/free-vector/refer-friend-concept-affiliate-marketing-earn-money_18622-633.jpg',
                width: '100%',
                height: '50%'
            
            }} />
            <Text style={{margin: 10, fontSize: 20, marginLeft: 100}}>Reafer and Earn up to $100</Text>
            <TextInput
                        mode= 'outlined'
                        value='2xu4j'
                        style={{
                            width: '90%',   
                            marginLeft: '5%'
                        }}
                        theme={{ colors: { primary: '#21c179',underlineColor:'#21c179'}, roundness: 50}}
                        autoCapitalize='none'
                        editable={false}
                        right={<TextInput.Icon name="pencil" />}
                    />
        </View>
        </ScrollView>
        </SafeAreaView>
    );
};

export default InviteScreen;