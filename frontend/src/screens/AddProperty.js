import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Image,
} from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { Button, TextInput, RadioButton } from "react-native-paper";
import { Formik } from "formik";
import * as Yup from "yup";

const { width, height } = Dimensions.get("window");

const AddProperty = ({ navigation }) => {
  const [purpose, setPurpose] = useState("sale");
  const [type, setType] = useState("commercial");

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}> Add Property </Text>
        <Formik
          initialValues={{
            purpose: "",
            type: "",
            title: "",
            bed: "",
            bath: "",
            area: "",
            floor: "",
            price: "",
            address: "",
            info: "",
            contact: "",
          }}
          validationSchema={Yup.object().shape({
            title: Yup.string().max(255).required("title is required"),
            bed: Yup.string().max(255).required("bed is required"),
            bath: Yup.string().max(255).required("bath is required"),
            area: Yup.string().max(255).required("area is required"),
            floor: Yup.string().max(255).required("floor is required"),
            price: Yup.string().max(255).required("price is required"),
            address: Yup.string().max(255).required("address is required"),
            info: Yup.string().max(255).required("info is required"),
            contact: Yup.string().max(255).required("contact is required"),
          })}
          onSubmit={(values) => {
            values.purpose = purpose;
            values.type = type;
            console.log(values);
            // login(values)
            //   .then((res) => {
            //     Toast.show({
            //       type: "success",
            //       text1: res.data.message,
            //       position: "bottom",
            //     });
            //     navigation.replace("Home");
            //   })
            //   .catch((error) => {
            //     Toast.show({
            //       type: "error",
            //       text1: error.response.data.error,
            //       position: "bottom",
            //     });
            //   });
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
            <View
              style={{
                top: "3%",
                left: "5%",
                marginBottom: 40,
              }}
            >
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
                    width: "90%",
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
                    <RadioButton value="sale" color="#8B0000" name="purpose" />
                    <Text style={{ top: 8 }}>Sale</Text>
                  </View>
                  <View
                    style={{
                      flexDirection: "row",
                      marginLeft: "6%",
                      marginRight: "6%",
                      padding: "3%",
                    }}
                  >
                    <RadioButton value="rent" color="#8B0000" name="purpose" />
                    <Text style={{ top: 8 }}>Rent</Text>
                  </View>
                </View>
              </RadioButton.Group>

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
                    width: "90%",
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

              <TouchableOpacity
                style={{
                  width: "90%",
                  height: "6%",
                  marginTop: 20,
                  justifyContent: "center",
                  borderRadius: 50,
                  borderColor: "grey",
                  borderWidth: 1,
                }}
              >
                <Text
                  style={{
                    fontSize: 15,
                    color: "grey",
                    textAlign: "left",
                    marginLeft: 13,
                  }}
                >
                  Upload Property Images
                </Text>
              </TouchableOpacity>

              <View>
                <TextInput
                  mode="outlined"
                  placeholder="Property Title"
                  style={{
                    width: "90%",
                  }}
                  theme={{
                    colors: {
                      primary: "#8B0000",
                      underlineColor: "transparent",
                    },
                    roundness: 50,
                  }}
                  autoCapitalize="none"
                  name="title"
                  onChangeText={handleChange("title")}
                  onBlur={handleBlur("title")}
                  value={values.title}
                />
              </View>
              {touched.title && errors.title && (
                <Text style={{ color: "red", left: 20 }}>{errors.title}</Text>
              )}

              <View>
                <TextInput
                  mode="outlined"
                  placeholder="No of Bedrooms"
                  style={{
                    width: "90%",
                  }}
                  theme={{
                    colors: {
                      primary: "#8B0000",
                      underlineColor: "transparent",
                    },
                    roundness: 50,
                  }}
                  autoCapitalize="none"
                  name="bed"
                  onChangeText={handleChange("bed")}
                  onBlur={handleBlur("bed")}
                  value={values.bed}
                />
              </View>
              {touched.bed && errors.bed && (
                <Text style={{ color: "red", left: 20 }}>{errors.bed}</Text>
              )}

              <View>
                <TextInput
                  mode="outlined"
                  placeholder="No of Bathrooms #"
                  style={{
                    width: "90%",
                  }}
                  theme={{
                    colors: {
                      primary: "#8B0000",
                      underlineColor: "transparent",
                    },
                    roundness: 50,
                  }}
                  autoCapitalize="none"
                  name="bath"
                  onChangeText={handleChange("bath")}
                  onBlur={handleBlur("bath")}
                  value={values.bath}
                />
              </View>
              {touched.bath && errors.bath && (
                <Text style={{ color: "red", left: 20 }}>{errors.bath}</Text>
              )}

              <View>
                <TextInput
                  mode="outlined"
                  placeholder="Area in Square feet"
                  style={{
                    width: "90%",
                  }}
                  theme={{
                    colors: {
                      primary: "#8B0000",
                      underlineColor: "transparent",
                    },
                    roundness: 50,
                  }}
                  autoCapitalize="none"
                  name="area"
                  onChangeText={handleChange("area")}
                  onBlur={handleBlur("area")}
                  value={values.area}
                />
              </View>
              {touched.area && errors.area && (
                <Text style={{ color: "red", left: 20 }}>{errors.area}</Text>
              )}

              <View>
                <TextInput
                  mode="outlined"
                  placeholder="No of Floors"
                  style={{
                    width: "90%",
                  }}
                  theme={{
                    colors: {
                      primary: "#8B0000",
                      underlineColor: "transparent",
                    },
                    roundness: 50,
                  }}
                  autoCapitalize="none"
                  name="floor"
                  onChangeText={handleChange("floor")}
                  onBlur={handleBlur("floor")}
                  value={values.floor}
                />
              </View>
              {touched.floor && errors.floor && (
                <Text style={{ color: "red", left: 20 }}>{errors.floor}</Text>
              )}

              <View>
                <TextInput
                  mode="outlined"
                  placeholder="Price"
                  style={{
                    width: "90%",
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
                <Text style={{ color: "red", left: 20 }}>{errors.price}</Text>
              )}

              <View>
                <TextInput
                  mode="outlined"
                  placeholder="Full Address"
                  style={{
                    width: "90%",
                  }}
                  theme={{
                    colors: {
                      primary: "#8B0000",
                      underlineColor: "transparent",
                    },
                    roundness: 50,
                  }}
                  autoCapitalize="none"
                  name="address"
                  onChangeText={handleChange("address")}
                  onBlur={handleBlur("address")}
                  value={values.address}
                />
              </View>
              {touched.address && errors.address && (
                <Text style={{ color: "red", left: 20 }}>{errors.address}</Text>
              )}

              <View>
                <TextInput
                  mode="outlined"
                  placeholder="Additional Information"
                  style={{
                    width: "90%",
                  }}
                  theme={{
                    colors: {
                      primary: "#8B0000",
                      underlineColor: "transparent",
                    },
                    roundness: 50,
                  }}
                  autoCapitalize="none"
                  name="info"
                  onChangeText={handleChange("info")}
                  onBlur={handleBlur("info")}
                  value={values.info}
                />
              </View>
              {touched.info && errors.info && (
                <Text style={{ color: "red", left: 20 }}>{errors.info}</Text>
              )}

              <View>
                <TextInput
                  mode="outlined"
                  placeholder="Contact Number"
                  style={{
                    width: "90%",
                  }}
                  theme={{
                    colors: {
                      primary: "#8B0000",
                      underlineColor: "transparent",
                    },
                    roundness: 50,
                  }}
                  autoCapitalize="none"
                  name="contact"
                  onChangeText={handleChange("contact")}
                  onBlur={handleBlur("contact")}
                  value={values.contact}
                />
              </View>
              {touched.contact && errors.contact && (
                <Text style={{ color: "red", left: 20 }}>{errors.contact}</Text>
              )}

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
                    icon="plus"
                    mode="contained"
                    // onPress={() => navigation.replace("Home")}
                    onPress={handleSubmit}
                  >
                    Add Property
                  </Button>
                </View>
              </View>
            </View>
          )}
        </Formik>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: "1%",
    flex: 1,
    top: "7%",
    width: width - 10,
    height: height / 2.5,
  },
  headinginput: {
    fontSize: 20,
    fontWeight: "bold",
  },
  heading: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    color: "#8B0000",
  },
  next_button_view: {
    left: "5%",
    marginBottom: "30%",
    alignContent: "center",
  },
  next_button: {
    width: "97%",
  },
});

export default AddProperty;
