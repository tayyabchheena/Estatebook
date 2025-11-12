import React, { useState } from "react";
import {
  Text,
  View,
  StyleSheet,
  FlatList,
  Image,
  ImageBackground,
  LinearGradient,
  Dimensions,
} from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";

const { width, height } = Dimensions.get("window");

function CategoriesSlider() {
  const [images, setimages, title, settitle] = useState([
    { src: require("../../assets/h1.jpeg"), id: "1", name: "Buy" },
    { src: require("../../assets/h2.jpeg"), id: "2", name: "Sell" },
    { src: require("../../assets/h1.jpeg"), id: "3", name: "Rent" },
    { src: require("../../assets/h2.jpeg"), id: "4", name: "Invest" },
  ]);
  return (
    <View style={{ alignItems:"center", top: "13%", width: width - 10, height: height / 1.5 }}>
      <View style={styles.sep}>
        <Text style={styles.heading}>Categories</Text>
      </View>

      <FlatList
        keyExtractor={(item) => item.id}
        numColumns={2}
        Vertical={true}
        showsVerticalScrollIndicator={false}
        data={images}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{ justifyContent: "center", alignItems: "center" }}
          >
            <Image
              source={item.src}
              style={{
                width: 170,
                height: 230,
                borderRadius: 10,
                margin: 5,
                marginLeft: 5,
              }}
            />

            <Text style={styles.txt}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    fontSize: 30,
    fontWeight: "bold",
    margin: 10,
  },
  sep: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  txt: {
    position: "absolute",
    fontSize: 27,
    color: "white",
  },
});

export default CategoriesSlider;
