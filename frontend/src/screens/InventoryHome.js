import React, { useState, useEffect } from "react";
import {
  Text,
  View,
  ImageBackground,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  RefreshControl,
} from "react-native";

import { SearchBar } from "react-native-elements";
import InventoryPost from "../components/InventoryPost";

import { getInventory } from "../api/api";

const wait = (timeout) => {
  return new Promise((resolve) => setTimeout(resolve, timeout));
};

const InventoryHome = () => {
  const [search, setSearch] = useState("");
  const [AllPost, SetAllPost] = useState([]);

  const [refreshing, setRefreshing] = useState(false);
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    wait(2000).then(() => {
      post();
      setRefreshing(false);
    });
  }, []);
  useEffect(() => {
    post();
  }, []);

  const post = () => {
    getInventory()
      .then((res) => {
        console.log(res.data.data);
        SetAllPost(res.data.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={{ flex: 1 }}>
          <ImageBackground
            style={styles.img_back}
            source={require("../../assets/bg.jpg")}
          >
            <View
              style={{
                marginLeft: "4%",
                marginTop: "15%",
                position: "absolute",
              }}
            >
              <Text style={{ color: "white", fontSize: 40 }}>Welcome to</Text>
              <Text
                style={{ color: "white", fontSize: 40, fontWeight: "bold" }}
              >
                Estate Book's Inventory
              </Text>
            </View>

            <View style={styles.Serch_view}>
              <SearchBar
                placeholder="Search Inventory Here"
                containerStyle={styles.search_container}
                inputContainerStyle={styles.input_search_container}
                inputStyle={{ backgroundColor: "white", color: "black" }}
                autoCapitalize="none"
                underlineColor="transparent"
                onChangeText={setSearch}
                value={search}
              />
            </View>
          </ImageBackground>
          <View style={{ flex: 1, marginBottom: "35%", top: -30 }}>
            {AllPost?.map((u) => (
              <InventoryPost
                purpose={u.purpose}
                id={u._id}
                agentName={u.agentName}
                society={u.society}
                plot={u.plot}
                price={u.price}
                description={u.description}
                type={u.type}
                time={u.createdAt}
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    top: "5%",
  },
  img_back: {
    width: "100%",
    height: 350,
  },
  Serch_view: {
    left: "5%",
    width: "100%",
    marginTop: "55%",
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
export default InventoryHome;
