import React, { useState } from "react";
import { View } from "react-native";
import LottieView from "lottie-react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
const SplashScreen = ({ navigation }) => {
  const [Id, setId] = useState();
  const getData = async () => {
    try {
      const value = await AsyncStorage.getItem("auth_user");

      if (value !== null) {
        const data = JSON.parse(value);

        setId(data);
      }
    } catch (e) {
      // error reading value
    }
  };
  getData();
  console.log(Id);
  return (
    <View
      style={{
        flex: 1,
        width: "100%",
        height: "100%",
        backgroundColor: "#8B0000",
      }}
    >
      <LottieView
        source={require("../../assets/splash.json")}
        autoPlay
        loop={false}
        speed={0.7}
        onAnimationFinish={() => {
          // Id != null
          //   ? navigation.replace("Home")
          //   : navigation.replace("Welcome");
          navigation.replace("Welcome");
        }}
      />
    </View>
  );
};

export default SplashScreen;
