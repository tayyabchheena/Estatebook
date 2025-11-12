import React, { useState } from "react";
import { View, Text, StyleSheet, SafeAreaView, Dimensions } from "react-native";
import { SearchBar } from "react-native-elements";
import CategoriesSlider from "../components/CategoriesSlider";

const { width, height } = Dimensions.get("window");

const ExploorScreen = () => {
  const [search, setSearch] = useState("");

  return (
    <View style={styles.container}>
      <View style={styles.Serch_view}>
        <SearchBar
          placeholder="Search here"
          containerStyle={styles.search_container}
          inputContainerStyle={styles.input_search_container}
          inputStyle={{ backgroundColor: "white", color: "black" }}
          autoCapitalize="none"
          underlineColor="transparent"
          onChangeText={setSearch}
          value={search}
        />
      </View>
      <CategoriesSlider />
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    margin: "1%",
    bottom: "3%",
    flex: 1,
    width: width - 10,
    height: height / 3.5,
    alignItems: "center",
  },
  Serch_view: {
    left: "5%",
    width: "100%",
    marginTop: "25%",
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
export default ExploorScreen;
