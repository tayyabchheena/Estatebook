import React from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Text,
  Dimensions,
  Image,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import { List, Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { Ionicons, FontAwesome } from '@expo/vector-icons';
import PropertyDetail from '../screens/PropertyDetail';

const { width, height } = Dimensions.get('window');

const Products = ({ data }) => {
  const navigation = useNavigation();

  if (data && data.length) {
    return (
      <View style={{ flex: 1 }}>
        <View style={styles.txtview}>
          <Text style={styles.txts}> Our Property Collections </Text>
        </View>

        <FlatList
          keyExtractor={(item, index) => 'key' + index}
          vertical
          pagingEnabled
          scrollEnabled
          data={data}
          renderItem={({ item }) => {
            return (
              <View style={styles.cardView}>
                {/* Property Image */}
                <ImageBackground
                  imageStyle={{ borderRadius: 10 }}
                  style={styles.image}
                  source={{ uri: item.url }}
                >
                  <Image
                    source={item.h2}
                    style={{
                      width: 30,
                      height: 30,
                      tintColor: 'white',
                      top: 10,
                      left: '89%',
                    }}
                  />
                </ImageBackground>

                {/* Property Info */}
                <TouchableOpacity
                  onPress={() => navigation.navigate('Property Detail')}
                >
                  <View style={{ width: '100%', paddingHorizontal: 5 }}>
                    <List.Item
                      title={item.title}
                      description="Lahore, Pakistan"
                      titleStyle={styles.text}
                    />
                    <View style={{ flexDirection: 'row', marginTop: -7 }}>
                      <Text style={styles.infoText}>1 BD</Text>
                      <Text style={styles.infoText}>1 BA</Text>
                      <Text style={styles.infoText}>1056 sq.ft</Text>
                    </View>
                  </View>
                </TouchableOpacity>

                {/* Price & Contact Button */}
                <View style={styles.bottomRow}>
                  <Text style={styles.price}>{item.price}</Text>
                </View>

                {/* Like / Comment / Share Row BELOW Contact Agent */}
                <View style={styles.socialRow}>
                  <TouchableOpacity
                    style={styles.socialButton}
                    onPress={() => console.log('Liked!')}
                  >
                    <Ionicons
                      name="heart-outline"
                      size={22}
                      color="#8B0000"
                    />
                    <Text style={styles.socialText}>Like</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.socialButton}
                    onPress={() => console.log('Comment!')}
                  >
                    <FontAwesome
                      name="comment-o"
                      size={20}
                      color="#8B0000"
                    />
                    <Text style={styles.socialText}>Comment</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.socialButton}
                    onPress={() => console.log('Shared!')}
                  >
                    <Ionicons
                      name="share-social-outline"
                      size={22}
                      color="#8B0000"
                    />
                    <Text style={styles.socialText}>Share</Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          }}
        />
      </View>
    );
  }

  return null;
};

const styles = StyleSheet.create({
  txtview: {
    marginBottom: '5%',
  },
  txts: {
    marginLeft: 4,
    fontSize: 25,
  },
  cardView: {
    flex: 1,
    width: '97%',
    backgroundColor: 'white',
    margin: 5,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0.5, height: 0.5 },
    shadowOpacity: 0.5,
    shadowRadius: 3,
    elevation: 5,
    overflow: 'hidden',
    paddingBottom: 10,
  },
  image: {
    width: '100%',
    height: height / 3.5,
  },
  text: {
    fontSize: 20,
    color: 'black',
    fontWeight: 'bold',
  },
  infoText: {
    fontWeight: 'bold',
    marginLeft: '4%',
    marginRight: '3%',
  },
  price: {
    fontSize: 19,
    color: '#8B0000',
    fontWeight: 'bold',
    marginLeft: '4%',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  contactButton: {
    borderColor: '#8B0000',
  },
  contactLabel: {
    color: '#8B0000',
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 10,
    borderTopWidth: 0.5,
    borderTopColor: '#ccc',
    marginTop: 5,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  socialText: {
    marginLeft: 6,
    fontSize: 15,
    color: '#8B0000',
    fontWeight: '500',
  },
});

export default Products;
