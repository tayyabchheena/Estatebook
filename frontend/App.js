import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import Navigation from "./src/navigation/Navigation";
import Toast from "react-native-toast-message";
import ToastContext from "./src/context/ToastContext";

const toastOptions = {
  position: "bottom",
  visibilityTime: 2000,
  // hideProgressBar: false,
  // closeOnClick: true,
  // pauseOnHover: true,
  // draggable: true,
  // progress: undefined,
};

export default function App() {
  return (
    <>
      <NavigationContainer>
        <Navigation />
      </NavigationContainer>
      <Toast config={toastOptions} />
    </>
  );
}
