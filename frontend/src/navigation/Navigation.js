import React from "react";
import { Dimensions, View, Image, Text, TouchableOpacity } from "react-native";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";

import HomeScreen from "../screens/HomeScreen";
import InventoryHome from "../screens/InventoryHome";
import SplashScreen from "../screens/SplashScreen";
import SignupScreen from "../screens/SignupScreen";
import LoginScreen from "../screens/LoginScreen";
import WelcomeScreen from "../screens/WelcomeScreen";
import ExploorScreen from "../screens/ExploorScreen";
import SaveScreen from "../screens/SaveScreen";
import SeetingScreen from "../screens/SeetingScreen";
import AddProperty from "../screens/AddProperty";
import InviteScreen from "../screens/settingScreens/InviteScreen";
import AddOffice from "../screens/AddOffice";
import AboutUs from "../screens/settingScreens/AboutUs";
import AddInventory from "../screens/AddInventory";
import ModalScreen from "../components/ModalScreen";
import PropertyDetail from "../screens/PropertyDetail";

const Stack = createStackNavigator();
const BottomTab = createBottomTabNavigator();

const Setting = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { height: 70 },
        headerTintColor: "black",
        headerTitleStyle: { fontWeight: "bold", fontSize: 22 },
        headerTitleAlign: "center",
      }}
    >
      <Stack.Screen
        name="Settings"
        component={SeetingScreen}
        options={{
          headerTransparent: true,
          headerTitle: "",
          headerLeft: () => null,
        }}
      />
      <Stack.Screen name="Your Saved Items" component={SaveScreen} />
      <Stack.Screen name="Share to Your Friends" component={InviteScreen} />
      <Stack.Screen name="Submit Your Office" component={AddOffice} />
      <Stack.Screen name="About Us" component={AboutUs} />
    </Stack.Navigator>
  );
};

const { height } = Dimensions.get("window");

// 🧭 Bottom Tabs (with custom central button)
const HomeTabs = () => {
  const navigation = useNavigation();

  return (
    <BottomTab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: "absolute",
          bottom: 8,
          left: 20,
          right: 20,
          elevation: 0,
          backgroundColor: "white",
          borderRadius: 15,
          height: height / 10,
        },
      }}
    >
      <BottomTab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={{ alignItems: "center", justifyContent: "center" }}>
              <Image
                source={require("../../assets/b_home.png")}
                style={{
                  width: 25,
                  height: 25,
                  tintColor: focused ? "#8B0000" : "#aaaaaa",
                }}
              />
              <Text
                style={{
                  color: focused ? "#8B0000" : "#aaaaaa",
                  fontSize: 12,
                }}
              >
                Home
              </Text>
            </View>
          ),
        }}
      />

      <BottomTab.Screen
        name="Inventory"
        component={InventoryHome}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={{ alignItems: "center", justifyContent: "center" }}>
              <Image
                source={require("../../assets/b_inventory.png")}
                style={{
                  width: 25,
                  height: 25,
                  tintColor: focused ? "#8B0000" : "#aaaaaa",
                }}
              />
              <Text
                style={{
                  color: focused ? "#8B0000" : "#aaaaaa",
                  fontSize: 12,
                }}
              >
                Inventory
              </Text>
            </View>
          ),
        }}
      />

      {/* ✅ Custom Center Button (opens modal) */}
      <BottomTab.Screen
        name="AddButton"
        component={View}
        options={{
          tabBarButton: () => (
            <TouchableOpacity
              onPress={() => navigation.navigate("Modal")}
              style={{
                justifyContent: "center",
                alignItems: "center",
                top: -20,
              }}
            >
              <Image
                source={require("../../assets/b_plus.png")}
                style={{
                  width: 60,
                  height: 60,
                  tintColor: "#8B0000",
                }}
              />
            </TouchableOpacity>
          ),
        }}
      />

      <BottomTab.Screen
        name="Exploor"
        component={ExploorScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={{ alignItems: "center", justifyContent: "center" }}>
              <Image
                source={require("../../assets/b_exploor.jpg")}
                style={{
                  width: 25,
                  height: 25,
                  tintColor: focused ? "#8B0000" : "#aaaaaa",
                }}
              />
              <Text
                style={{
                  color: focused ? "#8B0000" : "#aaaaaa",
                  fontSize: 12,
                }}
              >
                Explore
              </Text>
            </View>
          ),
        }}
      />

      <BottomTab.Screen
        name="Setting"
        component={Setting}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={{ alignItems: "center", justifyContent: "center" }}>
              <Image
                source={require("../../assets/b_menu.png")}
                style={{
                  width: 25,
                  height: 25,
                  tintColor: focused ? "#8B0000" : "#aaaaaa",
                }}
              />
              <Text
                style={{
                  color: focused ? "#8B0000" : "#aaaaaa",
                  fontSize: 12,
                }}
              >
                More
              </Text>
            </View>
          ),
        }}
      />
    </BottomTab.Navigator>
  );
};

// 🧭 Root Stack
const Navigation = () => {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="Welcome"
    >
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: true, title: "Login using Mobile" }}
      />
      <Stack.Screen
        name="Signup"
        component={SignupScreen}
        options={{ headerShown: true, title: "Sign up using Mobile" }}
      />
      <Stack.Screen name="HomeTabs" component={HomeTabs} />

      {/* ✅ Modal now appears as popup */}
      <Stack.Screen
        name="Modal"
        component={ModalScreen}
        options={{
          presentation: "modal",
          headerShown: false,
        }}
      />

      <Stack.Screen name="Add Inventory" component={AddInventory} />
      <Stack.Screen name="Add Property" component={AddProperty} />
      <Stack.Screen name="Property Detail" component={PropertyDetail} />
    </Stack.Navigator>
  );
};

export default Navigation;