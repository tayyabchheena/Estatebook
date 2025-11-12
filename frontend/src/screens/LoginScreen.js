import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Image,
} from "react-native";
import { Button, TextInput } from "react-native-paper";
import * as Yup from "yup";
import { Formik } from "formik";
import { login } from "../api/api";
import Toast from "react-native-toast-message";
import AsyncStorage from "@react-native-async-storage/async-storage";

const { width, height } = Dimensions.get("window");

const LoginScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <View style={styles.img1}>
        <Image source={require("../../assets/Ittillaa_logo.png")} />
      </View>
      <Formik
        initialValues={{ email: "", password: "" }}
        validationSchema={Yup.object().shape({
          email: Yup.string()
            .email("Must be a valid email")
            .max(255)
            .required("Email is required"),
          password: Yup.string().max(255).required("Password is required"),
        })}
        onSubmit={(values) => {
          login(values)
            .then(async (res) => {
              const jsonValue = JSON.stringify(res.data.data);
              await AsyncStorage.setItem("auth_user", jsonValue);
              await AsyncStorage.setItem(
                "access_token",
                res.data.data.accessToken
              );
              Toast.show({
                type: "success",
                text1: res.data.message,
                position: "bottom",
              });
              navigation.replace("Home");
            })
            .catch((error) => {
              Toast.show({
                type: "error",
                text1: error.response?.data?.error || "Login failed",
                position: "bottom",
              });
            });
        }}
      >
        {({
          errors,
          handleChange,
          handleBlur,
          handleSubmit,
          values,
          touched,
        }) => (
          <View style={{ height: height / 3, top: "5%" }}>
            <View style={{ left: "5%" }}>
              <TextInput
                mode="outlined"
                placeholder="Enter your Email"
                style={{ width: "90%" }}
                theme={{
                  colors: { primary: "#8B0000", underlineColor: "transparent" },
                  roundness: 50,
                }}
                autoCapitalize="none"
                name="email"
                onChangeText={handleChange("email")}
                onBlur={handleBlur("email")}
                value={values.email}
              />
              {touched.email && errors.email && (
                <Text style={{ color: "red", left: 20 }}>{errors.email}</Text>
              )}

              <TextInput
                mode="outlined"
                placeholder="Password"
                style={{ width: "90%" }}
                theme={{
                  colors: { primary: "#8B0000", underlineColor: "transparent" },
                  roundness: 50,
                }}
                autoCapitalize="none"
                secureTextEntry
                name="password"
                onChangeText={handleChange("password")}
                onBlur={handleBlur("password")}
                value={values.password}
              />
              {touched.password && errors.password && (
                <Text style={{ color: "red", left: 20 }}>{errors.password}</Text>
              )}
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
                    elevation: 0, // Fix shadow error on Android
                  }}
                  labelStyle={{ fontSize: 15 }}
                  icon="login"
                  mode="contained"
                  onPress={handleSubmit}
                >
                  Login here
                </Button>
              </View>
            </View>

            <View style={{ marginTop: "7%", marginLeft: "24%", flexDirection: "row" }}>
              <Text>Don't have an account?</Text>
              <TouchableOpacity
                onPress={() => navigation.replace("Signup")}
                style={{ marginLeft: 2 }}
              >
                <Text style={{ color: "#8B0000", fontSize: 15 }}>Click here!</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.button_View}>
              <View style={styles.tw_button}>
                <Button
                  contentStyle={{
                    padding: 10,
                    borderRadius: 50,
                    backgroundColor: "#EA4335",
                  }}
                  style={{ marginLeft: 30, borderRadius: 50, elevation: 0 }}
                  labelStyle={{ color: "white", fontSize: 15 }}
                  icon="google"
                  mode="contained"
                  onPress={() => console.log("Google pressed")}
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
                  style={{ marginRight: 30, borderRadius: 50, elevation: 0 }}
                  labelStyle={{ fontSize: 15, color: "white" }}
                  icon="facebook"
                  mode="contained"
                  onPress={() => navigation.replace("HomeTabs")}
                >
                  Facebook
                </Button>
              </View>
            </View>
          </View>
        )}
      </Formik>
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
  img1: {
    width: "30%",
    height: "30%",
    marginBottom: 30,
  },
  next_button_view: {
    left: "5%",
    top: "5%",
  },
  next_button: {
    width: "97%",
  },
  button_View: {
    flexDirection: "row",
    marginTop: "5%",
    alignItems: "center",
    alignContent: "center",
  },
  tw_button: {
    width: "48%",
    margin: 5,
  },
});

export default LoginScreen;