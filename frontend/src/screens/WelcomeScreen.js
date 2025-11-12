import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  Image,
} from "react-native";
import { Headline, Button, Divider } from "react-native-paper";

const { width, height } = Dimensions.get("window");

const WelcomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <Headline style={styles.headline1}>Welcome to </Headline>
        <Headline style={styles.headline2}>ESTATE BOOK</Headline>
      </View>
      <View style={styles.img1}>
        <Image source={require("../../assets/Ittillaa_logo.png")} />
      </View>
      <View style={styles.b_container}>
        <View style={styles.button_View}>
          <View style={styles.tw_button}>
            <Button
              contentStyle={{
                padding: 10,
                borderRadius: 50,
                backgroundColor: "#EA4335",
              }}
              style={{
                marginLeft: 30,
                borderRadius: 50,
              }}
              labelStyle={{
                color: "white",
                fontSize: 15,
              }}
              icon="google"
              mode="contained"
              onPress={() => console.log("Pressed")}
            >
              Google
            </Button>
          </View>
          <View style={styles.tw_button}>
            <Button
              contentStyle={{
                padding: 10,
                borderRadius: 50,
                backgroundColor: "#3a5799",
              }}
              style={{
                marginRight: 30,
                borderRadius: 50,
              }}
              labelStyle={{
                fontSize: 15,
              }}
              icon="facebook"
              mode="contained"
              onPress={() => console.log("Pressed")}
            >
              Facebook
            </Button>
          </View>
        </View>

        <View style={styles.next_button_view}>
          <View style={styles.next_button}>
            <Button
              contentStyle={{
                padding: 8,
                borderRadius: 50,
                backgroundColor: "#8B0000",
              }}
              style={{
                marginRight: 30,
                borderRadius: 50,
              }}
              labelStyle={{
                fontSize: 15,
              }}
              icon="login"
              mode="contained"
              onPress={() => navigation.replace("Login")}
            >
              Login in using Mobile/Email
            </Button>
          </View>
        </View>
      </View>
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
  },
  heading: {
    flex: 1,
    position: "absolute",
    top: "12%",
    alignSelf: "center",
  },
  headline1: {
    color: "#8B0000",
    fontSize: 25,
    textAlign: "center",
  },
  headline2: {
    color: "#8B0000",
    fontSize: 30,
    textAlign: "center",
    fontWeight: "bold",
  },
  img1: {
    flex: 1,
    position: "absolute",
    marginTop: "50%",
    alignSelf: "center",
  },
  b_container: {
    height: height / 3.5,
    top: "70%",
  },
  button_View: {
    flexDirection: "row",
    position: "absolute",
    alignItems: "center",
    alignContent: "center",
    marginTop: "8%",
  },
  tw_button: {
    width: "48%",
    margin: 5,
  },
  next_button_view: {
    alignContent: "center",
    alignItems: "center",
    marginLeft: "9%",
    marginTop: "29%",
  },
  next_button: {
    width: "100%",
  },
  t_view: {
    flexDirection: "row",
    alignContent: "center",
    alignItems: "center",
    top: 100,
    marginLeft: "10%",
  },
});

export default WelcomeScreen;
