import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  StyleSheet,
  FlatList,
  Text,
  Dimensions,
  Image,
  TouchableOpacity,
  ImageBackground,
} from "react-native";
import { Card } from "react-native-elements";
import moment from "moment";
import { Entypo, Ionicons } from "@expo/vector-icons";
import { Divider } from "react-native-elements/dist/divider/Divider";
const { width, height } = Dimensions.get("window");
const InventoryPost = ({
  purpose,
  id,
  agentName,
  society,
  plot,
  price,
  description,
  type,
  time,
}) => {
  const users = [
    {
      ofcname: "Office Name",
      time: "10 minutes ago",
      location: "Behria Town Lahore",
      description:
        "In publishing and graphic design, Lorem ipsum is a placeholder text commonly used to demonstrate the visual form of a document or a typeface without relying on meaningful content. Lorem ipsum may be used as a placeholder before the final copy",
      avatar:
        "https://images-na.ssl-images-amazon.com/images/M/MV5BMTgxMTc1MTYzM15BMl5BanBnXkFtZTgwNzI5NjMwOTE@._V1_UY256_CR16,0,172,256_AL_.jpg",
      heading: "Residential Plot for Sale",
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, height: 200 }}>
      <Card>
        <View style={{ height: 150 }}>
          <Text style={styles.heading}>
            {type} Plot for {purpose}
          </Text>

          <View key={id} style={styles.user}>
            <View style={styles.saveicon}>
              <TouchableOpacity>
                <Entypo name="heart-outlined" size={24} color="#8B0000" />
              </TouchableOpacity>
            </View>
            <View style={{ flexDirection: "row", top: -20 }}>
              <View>
                <Image
                  style={styles.image}
                  resizeMode="cover"
                  source={{
                    uri: "https://images-na.ssl-images-amazon.com/images/M/MV5BMTgxMTc1MTYzM15BMl5BanBnXkFtZTgwNzI5NjMwOTE@._V1_UY256_CR16,0,172,256_AL_.jpg",
                  }}
                />
              </View>
              <View style={{ flexDirection: "column" }}>
                <Text style={styles.ofcname}>{agentName}</Text>
                <View style={{ flexDirection: "row" }}>
                  <Ionicons
                    style={styles.locationIcon}
                    name="time"
                    size={17}
                    color="grey"
                  />
                  <Text style={styles.time}>{moment(time).format("LLLL")}</Text>
                </View>
                <View style={{ flexDirection: "row" }}>
                  <Entypo
                    style={styles.timeIcon}
                    name="location-pin"
                    size={17}
                    color="grey"
                  />
                  <Text style={styles.dec}>{society}</Text>
                </View>
              </View>
            </View>

            <Text style={{ fontSize: 15 }}>
              {plot} {society} @ {price}
              {description}
            </Text>
          </View>
        </View>
      </Card>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  user: {
    flexDirection: "column",
    marginBottom: 2,
    marginTop: 2,
  },
  image: {
    width: 60,
    height: 60,
    marginRight: 10,
    borderColor: "#8B0000",
    borderWidth: 2,
    borderRadius: 10,
  },

  ofcname: {
    fontSize: 20,
    color: "#8B0000",
    fontWeight: "bold",
    top: -2,
    marginBottom: 7,
  },
  time: {
    fontSize: 15,
    color: "grey",
    top: -5,
  },
  locationIcon: {
    top: -6,
  },
  timeIcon: {
    top: 0,
  },
  location: {
    top: -5,
    color: "grey",
    fontSize: 16,
  },
  des: {
    top: -5,
    color: "grey",
    fontSize: 11,
  },
  saveicon: {
    flexDirection: "row-reverse",
  },
  des: {
    fontSize: 25,
    //   left:-77,
    top: -10,
    marginBottom: 30,
  },
  heading: {
    backgroundColor: "#8B0000",
    color: "white",
    textAlign: "center",
    paddingVertical: 5,
  },
});

export default InventoryPost;
