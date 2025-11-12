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
import { register } from "../api/api";
import Toast from "react-native-toast-message";

const { width, height } = Dimensions.get("window");

const SignupScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <View style={styles.img1}>
        <Image source={require("../../assets/Ittillaa_logo.png")} />
      </View>

      <Formik
        initialValues={{
          email: "",
          phone: "",
          password: "",
          pc: "",
          name: "",
        }}
        validationSchema={Yup.object().shape({
          email: Yup.string()
            .email("Must be a valid email")
            .max(255)
            .required("Email is required"),
          phone: Yup.string().max(255).required("Phone Number is required"),
          name: Yup.string().max(255).required("Name is required"),
          password: Yup.string().max(255).required("Password is required"),
          pc: Yup.string().oneOf(
            [Yup.ref("password"), null],
            "Passwords must match"
          ),
        })}
        onSubmit={(values) => {
          register(values)
            .then((res) => {
              Toast.show({
                type: "success",
                text1: res.data.message,
                position: "bottom",
              });
              navigation.replace("Login");
            })
            .catch((error) => {
              console.log(error);
              Toast.show({
                type: "error",
                text1: "Signup failed. Please try again.",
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
                  colors: { primary: "#21c179", underlineColor: "transparent" },
                  roundness: 50,
                }}
                autoCapitalize="none"
                onChangeText={handleChange("email")}
                onBlur={handleBlur("email")}
                value={values.email}
              />
              {touched.email && errors.email && (
                <Text style={styles.errorText}>{errors.email}</Text>
              )}

              <TextInput
                mode="outlined"
                placeholder="Enter your Name"
                style={{ width: "90%" }}
                theme={{
                  colors: { primary: "#21c179", underlineColor: "transparent" },
                  roundness: 50,
                }}
                autoCapitalize="none"
                onChangeText={handleChange("name")}
                onBlur={handleBlur("name")}
                value={values.name}
              />
              {touched.name && errors.name && (
                <Text style={styles.errorText}>{errors.name}</Text>
              )}

              <TextInput
                mode="outlined"
                placeholder="Enter Phone Number"
                style={{ width: "90%" }}
                theme={{
                  colors: { primary: "#21c179", underlineColor: "transparent" },
                  roundness: 50,
                }}
                autoCapitalize="none"
                onChangeText={handleChange("phone")}
                onBlur={handleBlur("phone")}
                value={values.phone}
              />
              {touched.phone && errors.phone && (
                <Text style={styles.errorText}>{errors.phone}</Text>
              )}

              <TextInput
                mode="outlined"
                placeholder="Password"
                style={{ width: "90%" }}
                theme={{
                  colors: { primary: "#21c179", underlineColor: "transparent" },
                  roundness: 50,
                }}
                autoCapitalize="none"
                secureTextEntry
                onChangeText={handleChange("password")}
                onBlur={handleBlur("password")}
                value={values.password}
              />
              {touched.password && errors.password && (
                <Text style={styles.errorText}>{errors.password}</Text>
              )}

              <TextInput
                mode="outlined"
                placeholder="Confirm Password"
                style={{ width: "90%" }}
                theme={{
                  colors: { primary: "#21c179", underlineColor: "transparent" },
                  roundness: 50,
                }}
                autoCapitalize="none"
                secureTextEntry
                onChangeText={handleChange("pc")}
                onBlur={handleBlur("pc")}
                value={values.pc}
              />
              {touched.pc && errors.pc && (
                <Text style={styles.errorText}>{errors.pc}</Text>
              )}
            </View>

            {/* ✅ Fixed Button (no shadow animation) */}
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
                    elevation: 0, // remove Android shadow
                    shadowColor: "transparent", // remove iOS shadow
                  }}
                  labelStyle={{
                    fontSize: 15,
                  }}
                  icon="login"
                  mode="contained"
                  onPress={handleSubmit} // ✅ Correct handler
                >
                  Sign up here!
                </Button>
              </View>
            </View>

            <View
              style={{
                marginTop: "7%",
                marginLeft: "24%",
                flexDirection: "row",
              }}
            >
              <Text>Already have an account ?</Text>
              <TouchableOpacity
                onPress={() => navigation.replace("Login")}
                style={{ marginLeft: 2 }}
              >
                <Text style={{ color: "#8B0000", fontSize: 15 }}>
                  Click here!
                </Text>
              </TouchableOpacity>
            </View>

            {/* Social Buttons */}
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
                    elevation: 0,
                    shadowColor: "transparent",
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
                    elevation: 0,
                    shadowColor: "transparent",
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
    top: -60,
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
  errorText: {
    color: "red",
    left: 20,
  },
});

export default SignupScreen;
