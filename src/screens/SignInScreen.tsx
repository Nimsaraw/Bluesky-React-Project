import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StatusBar,
  TouchableWithoutFeedback,
  Keyboard,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "../../global.css";
import {
  ALERT_TYPE,
  AlertNotificationRoot,
  Toast,
} from "react-native-alert-notification";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStack } from "../../App";
import { useTheme } from "../theme/ThemeProvider";

import CountryPicker, { Country } from "react-native-country-picker-modal";
import type { CountryCode } from "react-native-country-picker-modal";

type SignInProps = NativeStackNavigationProp<RootStack, "SignInScreen">;

export default function SignInScreen() {
  const navigation = useNavigation<SignInProps>();
  const { applied } = useTheme();

  const [countryCode, setCountryCode] = useState<CountryCode>("LK");
  const [country, setCountry] = useState<Country | null>(null);
  const [showPicker, setShowPicker] = useState(false);
  const [callingCode, setCallingCode] = useState("+94");
  const [contactNo, setContactNo] = useState("");
  const [loading, setLoading] = useState(false);

  const logo =
    applied === "light"
      ? require("../../assets/logo-dark.png")
      : require("../../assets/logo.png");

  const handleSignIn = async () => {
    if (!callingCode.trim()) {
      Toast.show({
        type: ALERT_TYPE.WARNING,
        title: "Warning",
        textBody: "Country code is required",
      });
      return;
    }
    if (!contactNo.trim()) {
      Toast.show({
        type: ALERT_TYPE.WARNING,
        title: "Warning",
        textBody: "Contact number is required",
      });
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("countryCode", callingCode);
      formData.append("contactNo", contactNo);

      const response = await fetch(
        "https://a136129ef42e.ngrok-free.app/BlueSky/SignInController",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();
      setLoading(false);

      if (data.status) {
        Toast.show({
          type: ALERT_TYPE.SUCCESS,
          title: "Success",
          textBody: "Signed in successfully!",
        });

        // ✅ Pass user data to HomeScreen
        navigation.navigate("HomeScreen", { user: data.user });
      } else {
        Toast.show({
          type: ALERT_TYPE.DANGER,
          title: "Error",
          textBody: data.message,
        });
      }
    } catch (error) {
      setLoading(false);
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: "Error",
        textBody: "Network error, please try again",
      });
      console.error(error);
    }
  };

  return (
    <AlertNotificationRoot>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={100}
        className="flex-1 bg-[#1C2333]"
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <SafeAreaView className="flex-1 items-center px-6">
            <StatusBar barStyle="light-content" backgroundColor="#1C2333" />

            {/* Logo */}
            <View className="items-center mt-8 px-6">
              <Image
                source={logo}
                className="h-28 w-24 mb-4"
                resizeMode="contain"
              />
              <Text className="text-lg text-slate-300 text-center font-medium">
                Welcome back! Sign in to continue
              </Text>
            </View>

            {/* Form Card */}
            <View className="bg-[#2A324A] rounded-2xl shadow-md p-5 mt-10 w-full">
              {/* Country Picker */}
              <View className="w-full my-3">
                <Pressable
                  className="flex-row items-center justify-between border-b border-[#ffdd57] pb-3 px-2"
                  onPress={() => setShowPicker(true)}
                >
                  
                  <Text className="text-[#ffdd57] font-bold text-lg">
                    {country ? `+${country.callingCode}` : callingCode}
                  </Text>
                

                <CountryPicker
                  countryCode={countryCode}
                  withFilter
                  withFlag
                  withCallingCode
                  withCountryNameButton={false}
                  visible={showPicker}
                  onClose={() => setShowPicker(false)}
                  onSelect={(c) => {
                    setCountryCode(c.cca2);
                    setCountry(c);
                    setCallingCode(c.callingCode?.[0] || "+94");
                    setShowPicker(false);
                  }}
                />
                </Pressable>
              </View>

              {/* Contact Number */}
              <View className="w-full my-3">
                <TextInput
                  placeholder="Contact Number"
                  placeholderTextColor="#ccc"
                  value={contactNo}
                  onChangeText={setContactNo}
                  keyboardType="phone-pad"
                  style={{
                    borderBottomWidth: 1,
                    borderColor: "#ffdd57",
                    paddingBottom: 6,
                    color: "white",
                  }}
                />
              </View>
            </View>

            {/* Sign In Button */}
            <View className="mt-10 w-full">
              <Pressable
                className={`bg-[#ffdd57] h-14 justify-center items-center rounded-full shadow-md ${
                  loading ? "opacity-50" : ""
                }`}
                onPress={handleSignIn}
                disabled={loading}
              >
                <Text className="text-black font-bold text-lg tracking-wide">
                  {loading ? "Signing In..." : "Sign In"}
                </Text>
              </Pressable>
            </View>

            {/* Navigate to Sign Up */}
            <View className="mt-4">
              <Text className="text-slate-300 text-center">
                Don't have an account?{" "}
                <Text
                  className="text-yellow-400 font-bold"
                  onPress={() => navigation.navigate("SignUpScreen")}
                >
                  Sign Up
                </Text>
              </Text>
            </View>
          </SafeAreaView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </AlertNotificationRoot>
  );
}
