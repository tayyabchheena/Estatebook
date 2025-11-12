import React, { useState} from 'react'
import{View, StyleSheet, FlatList, Image} from 'react-native';

function ProductImageSlider() {
    const [images, setimages] = useState([
      {src:require('../../assets/h1.jpeg'),id:'1'},
      {src:require('../../assets/h2.jpeg'),id:'2'},
      ]);
      return (
        <View>
        <FlatList
        keyExtractor={(item) => item.id}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
          data={images}
          renderItem={({ item }) => (
            <Image
              source={item.src}
              style={{
                width: 300,
                height: 200,
              }}              
            />
          )}
        />
        </View>
      );     
    };
    
const styles = StyleSheet.create({});

export default ProductImageSlider