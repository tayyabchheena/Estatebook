import React, { useState } from "react";
import {
  Text,
  View,
  ImageBackground,
  StyleSheet,
  SafeAreaView,
  FlatList,
} from "react-native";
import Products from "../components/Products";
import Carosel from "../../src/components/Carosel";
import { Caroseldata } from "../data/CaroselData";
import { SearchBar } from "react-native-elements";
import { PostData } from "../data/ProductsData";

const HomeScreen = () => {
  const [search, setSearch] = useState("");

  // We’ll use FlatList for main scroll — not ScrollView.
  // Everything above Products will be the FlatList header.
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={PostData}
        keyExtractor={(item, index) => "home-" + index}
        renderItem={({ item }) => null} // Products handles rendering internally
        ListHeaderComponent={
          <>
            {/* Header Background and Search */}
            <View style={{ flex: 1 }}>
              <ImageBackground
                style={styles.img_back}
                source={require("../../assets/bg.jpg")}
              >
                <View style={styles.Serch_view}>
                  <SearchBar
                    placeholder="Search Locality or Landmark"
                    containerStyle={styles.search_container}
                    inputContainerStyle={styles.input_search_container}
                    inputStyle={{ backgroundColor: "white", color: "black" }}
                    autoCapitalize="none"
                    underlineColor="transparent"
                    onChangeText={setSearch}
                    value={search}
                  />
                </View>

                <View
                  style={{
                    marginLeft: "4%",
                    marginTop: "50%",
                    position: "absolute",
                  }}
                >
                  <Text style={{ color: "white", fontSize: 40 }}>
                    Rent Smarter.
                  </Text>
                  <Text
                    style={{ color: "white", fontSize: 40, fontWeight: "bold" }}
                  >
                    Live Easy
                  </Text>
                </View>
              </ImageBackground>
            </View>

            {/* Carousel Section */}
            <View style={{ flex: 1, top: "-2.5%" }}>
              <Carosel data={Caroseldata} />
            </View>

            {/* Product Section */}
            <View
              style={{
                flex: 1,
                marginTop: "-12%",
                marginBottom: "25%",
                width: "100%",
              }}
            >
              <Products data={PostData} />
            </View>
          </>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  img_back: {
    width: "100%",
    height: 400,
  },
  app_header: {
    color: "#21c179",
    fontSize: 28,
  },
  Serch_view: {
    left: "5%",
    width: "100%",
    marginTop: "20%",
  },
  search_container: {
    width: "90%",
    padding: 3,
    position: "absolute",
    flex: 1,
    borderRadius: 50,
    backgroundColor: "white",
    borderBottomWidth: 0,
    borderTopWidth: 0,
  },
  input_search_container: {
    borderRadius: 50,
    backgroundColor: "white",
  },
});

export default HomeScreen;
