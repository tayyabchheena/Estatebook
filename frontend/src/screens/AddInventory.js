import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { Button, TextInput, RadioButton } from "react-native-paper";
import { Formik } from "formik";
import * as Yup from "yup";
import { addInventory } from "../api/api";
import Toast from "react-native-toast-message";
import AsyncStorage from "@react-native-async-storage/async-storage";

const { width, height } = Dimensions.get("window");

const AddInventory = ({ navigation }) => {
  const [purpose, setPurpose] = useState("sale");
  const [type, setType] = useState("residential");
  const [Id, setId] = useState("");
  const [agentName, setagentName] = useState("");
  const getData = async () => {
    try {
      const value = await AsyncStorage.getItem("auth_user");

      if (value !== null) {
        const data = JSON.parse(value);

        setId(data._id);
        setagentName(data.name);
      }
    } catch (e) {
      // error reading value
    }
  };
  getData();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View>
        <Text style={styles.heading}> Add Inventory </Text>
        <Formik
          initialValues={{
            purpose: "",
            type: "",
            society: "",
            plot: "",
            phone: "",
            price: "",
            description: "",
            userId: "",
            agentName: "",
          }}
          validationSchema={Yup.object().shape({
            society: Yup.string().max(255).required("plot is required"),
            plot: Yup.string().max(255).required("plot is required"),
            phone: Yup.string().max(255).required("phone is required"),
            price: Yup.string().max(255).required("price is required"),
            description: Yup.string()
              .max(255)
              .required("description is required"),
          })}
          onSubmit={(values) => {
            values.purpose = purpose;
            values.type = type;
            values.userId = Id;
            values.agentName = agentName;
            console.log(values);
            addInventory(values).then((res) => {
              navigation.goBack();
              Toast.show({
                type: "success",
                text1: res.data.message,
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
            <View style={{ top: "3%", height: height / 0.6 }}>
              <View style={{ margin: "5%", marginTop: "-2%" }}>
                <Text style={styles.headinginput}>Purpose</Text>
                <RadioButton.Group
                  onValueChange={(newValue) => setPurpose(newValue)}
                  value={purpose}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      backgroundColor: "#d3d3d3",
                      borderRadius: 50,
                      marginTop: "4%",
                    }}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        marginLeft: "2%",
                        marginRight: "2%",
                        padding: "3%",
                      }}
                    >
                      <RadioButton
                        value="sale"
                        color="#8B0000"
                        name="purpose"
                      />
                      <Text style={{ top: 8 }}>Sale</Text>
                    </View>
                    <View
                      style={{
                        flexDirection: "row",
                        marginLeft: "2%",
                        marginRight: "2%",
                        padding: "3%",
                      }}
                    >
                      <RadioButton
                        value="rent"
                        color="#8B0000"
                        name="purpose"
                      />
                      <Text style={{ top: 8 }}>Rent</Text>
                    </View>
                    <View
                      style={{
                        flexDirection: "row",
                        marginLeft: "2%",
                        marginRight: "2%",
                        padding: "3%",
                      }}
                    >
                      <RadioButton
                        value="require"
                        color="#8B0000"
                        name="purpose"
                      />
                      <Text style={{ top: 8 }}>Require</Text>
                    </View>
                  </View>
                </RadioButton.Group>

                <View style={{ marginTop: "5%" }}>
                  <Text style={styles.headinginput}>Type</Text>
                  <RadioButton.Group
                    onValueChange={(newValue) => setType(newValue)}
                    value={type}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        backgroundColor: "#d3d3d3",
                        borderRadius: 50,
                        marginTop: "4%",
                      }}
                    >
                      <View
                        style={{
                          flexDirection: "row",
                          marginLeft: "6%",
                          marginRight: "6%",
                          padding: "3%",
                        }}
                      >
                        <RadioButton
                          value="residential"
                          color="#8B0000"
                          name="type"
                        />
                        <Text style={{ top: 8 }}>Residential</Text>
                      </View>
                      <View
                        style={{
                          flexDirection: "row",
                          marginLeft: "6%",
                          marginRight: "6%",
                          padding: "3%",
                        }}
                      >
                        <RadioButton
                          value="commercial"
                          color="#8B0000"
                          name="type"
                        />
                        <Text style={{ top: 8 }}>Commercial</Text>
                      </View>
                    </View>
                  </RadioButton.Group>
                </View>

                <View style={{ marginTop: "5%" }}>
                  <Text style={styles.headinginput}>Society</Text>
                  <View
                    style={{
                      flexDirection: "row",
                      borderRadius: 50,
                      marginTop: "3%",
                    }}
                  >
                    <TextInput
                      mode="outlined"
                      placeholder=" Enter Society Name"
                      style={{
                        width: "100%",
                        backgroundColor: "#d3d3d3",
                      }}
                      theme={{
                        colors: {
                          primary: "#8B0000",
                          underlineColor: "transparent",
                        },
                        roundness: 50,
                      }}
                      autoCapitalize="none"
                      name="society"
                      onChangeText={handleChange("society")}
                      onBlur={handleBlur("society")}
                      value={values.society}
                    />
                  </View>
                  {touched.society && errors.society && (
                    <Text style={{ color: "red", left: 20 }}>
                      {errors.society}
                    </Text>
                  )}
                </View>

                <View style={{ marginTop: "5%" }}>
                  <Text style={styles.headinginput}>Plot #</Text>
                  <View
                    style={{
                      flexDirection: "row",
                      borderRadius: 50,
                      marginTop: "3%",
                    }}
                  >
                    <TextInput
                      mode="outlined"
                      placeholder="Enter Plot Number"
                      style={{
                        width: "100%",
                        backgroundColor: "#d3d3d3",
                      }}
                      theme={{
                        colors: {
                          primary: "#8B0000",
                          underlineColor: "transparent",
                        },
                        roundness: 50,
                      }}
                      autoCapitalize="none"
                      name="plot"
                      onChangeText={handleChange("plot")}
                      onBlur={handleBlur("plot")}
                      value={values.plot}
                    />
                  </View>
                  {touched.plot && errors.plot && (
                    <Text style={{ color: "red", left: 20 }}>
                      {errors.plot}
                    </Text>
                  )}
                </View>

                <View style={{ marginTop: "5%" }}>
                  <Text style={styles.headinginput}>Phone #</Text>
                  <View
                    style={{
                      flexDirection: "row",
                      borderRadius: 50,
                      marginTop: "3%",
                    }}
                  >
                    <TextInput
                      mode="outlined"
                      placeholder="Enter Phone Number"
                      style={{
                        width: "100%",
                        backgroundColor: "#d3d3d3",
                      }}
                      theme={{
                        colors: {
                          primary: "#8B0000",
                          underlineColor: "transparent",
                        },
                        roundness: 50,
                      }}
                      autoCapitalize="none"
                      name="phone"
                      onChangeText={handleChange("phone")}
                      onBlur={handleBlur("phone")}
                      value={values.phone}
                    />
                  </View>
                  {touched.phone && errors.phone && (
                    <Text style={{ color: "red", left: 20 }}>
                      {errors.phone}
                    </Text>
                  )}
                </View>

                <View style={{ marginTop: "5%" }}>
                  <Text style={styles.headinginput}>Price</Text>
                  <View
                    style={{
                      flexDirection: "row",
                      borderRadius: 50,
                      marginTop: "3%",
                    }}
                  >
                    <TextInput
                      mode="outlined"
                      placeholder="Enter Price"
                      style={{
                        width: "100%",
                        backgroundColor: "#d3d3d3",
                      }}
                      theme={{
                        colors: {
                          primary: "#8B0000",
                          underlineColor: "transparent",
                        },
                        roundness: 50,
                      }}
                      autoCapitalize="none"
                      name="price"
                      onChangeText={handleChange("price")}
                      onBlur={handleBlur("price")}
                      value={values.price}
                    />
                  </View>
                  {touched.price && errors.price && (
                    <Text style={{ color: "red", left: 20 }}>
                      {errors.price}
                    </Text>
                  )}
                </View>

                <View style={{ marginTop: "5%" }}>
                  <Text style={styles.headinginput}>Description</Text>
                  <View
                    style={{
                      flexDirection: "row",
                      borderRadius: 30,
                      marginTop: "3%",
                    }}
                  >
                    <TextInput
                      mode="outlined"
                      placeholder="Description"
                      style={{
                        width: "100%",
                        backgroundColor: "#d3d3d3",
                        height: 55,
                      }}
                      theme={{
                        colors: {
                          primary: "#8B0000",
                          underlineColor: "transparent",
                        },
                        roundness: 30,
                      }}
                      autoCapitalize="none"
                      name="description"
                      onChangeText={handleChange("description")}
                      onBlur={handleBlur("description")}
                      value={values.description}
                    />
                  </View>
                  {touched.description && errors.description && (
                    <Text style={{ color: "red", left: 20 }}>
                      {errors.description}
                    </Text>
                  )}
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
                    type="submit"
                    icon="plus"
                    mode="contained"
                    // onPress={() => navigation.replace("Inventory")}
                    onPress={handleSubmit}
                  >
                    Add Inventory
                  </Button>
                </View>
              </View>
            </View>
          )}
        </Formik>
      </View>
    </ScrollView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    top: "8%",
    width: width - 10,
    height: height / 2.5,
    alignSelf: "center",
  },
  heading: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    color: "#8B0000",
  },
  next_button_view: {
    left: "5%",
  },
  next_button: {
    width: "97%",
  },
  headinginput: {
    fontSize: 20,
    fontWeight: "bold",
  },
});

export default AddInventory;
