import { StatusBar } from "expo-status-bar";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useState } from "react";
import CountryPicker, { Country } from "react-native-country-picker-modal";
import type { CountryCode } from "react-native-country-picker-modal";

import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { useUserRegistration } from "../components/UserContext";
import {
  ALERT_TYPE,
  AlertNotificationRoot,
  Toast,
} from "react-native-alert-notification";
import { validateCountryCode, validatePhoneNo } from "../util/Validation";

type ContactProps = NativeStackNavigationProp<RootStack, "ContactScreen">;

export default function ContactScreen() {
  const navigation = useNavigation<ContactProps>();

  const [countryCode, setCountryCode] = useState<CountryCode>("LK");
  const [country, setCountry] = useState<Country | null>(null);
  const [show, setShow] = useState<boolean>(false);

  const { setUserData } = useUserRegistration();
  const [callingCode, setCallingCode] = useState("+94");
  const [phoneNo, setPhoneNo] = useState("");

  return (
    <SafeAreaView className="flex-1 bg-[#1C2333]">
      <StatusBar hidden={true} />
      <AlertNotificationRoot>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
          className="flex-1 justify-center px-6"
        >
          {/* Logo Section */}
          <View className="items-center">
            <Image
              source={require("../../assets/logo.png")}
              className="h-32 w-28 mb-4"
              resizeMode="contain"
            />
            <Text className="text-white text-center text-lg font-semibold px-4">
              Let’s verify your contact number to help you connect with friends.
              Your contacts remain private.
            </Text>
          </View>

          {/* Card Container */}
          <View className="bg-white/10 rounded-2xl mt-10 p-6 shadow-lg">
            {/* Country Picker */}
            <View className="flex-row items-center justify-between border-b border-white/20 pb-3">
              <View className="flex-row items-center">
                <CountryPicker
                  countryCode={countryCode}
                  withFilter
                  withFlag
                  withCountryNameButton={false}
                  withCallingCode
                  visible={show}
                  onClose={() => setShow(false)}
                  onSelect={(c) => {
                    setCountryCode(c.cca2);
                    setCountry(c);
                    setShow(false);
                  }}
                />
                <Text className="ml-2 text-white font-medium">
                  {typeof country?.name === "string"
                    ? country.name
                    : (country?.name as any)?.common || "Select"}
                </Text>
                <View className="w-5" />

                <AntDesign name="caret-down" size={18} color="#ffdd57" />
              </View>
            </View>

            {/* Phone Input */}
            <View className="flex-row mt-5 space-x-3">
              <TextInput
                inputMode="tel"
                className="flex-[0.3] h-14 text-[#ffdd57] text-lg font-bold border border-[#ffdd57] rounded-xl px-3 text-center"
                placeholder="+94"
                placeholderTextColor="#aaa"
                editable={false}
                value={country ? `+${country.callingCode}` : callingCode}
                onChangeText={(text) => setCallingCode(text)}
              />
              <TextInput
                inputMode="tel"
                className="flex-1 h-14 text-[#ffdd57] text-lg font-bold border border-[#ffdd57] rounded-xl px-4"
                placeholder="77 #### ###"
                placeholderTextColor="#aaa"
                value={phoneNo}
                onChangeText={(text) => setPhoneNo(text)}
              />
            </View>
          </View>

          {/* Next Button */}
          <Pressable
            className="bg-[#ffdd57] mt-12 py-4 rounded-full items-center shadow-md"
            onPress={() => {
              const validCountryCode = validateCountryCode(callingCode);
              const validPhoneNo = validatePhoneNo(phoneNo);

              if (validCountryCode) {
                Toast.show({
                  type: ALERT_TYPE.WARNING,
                  title: "Warning",
                  textBody: validCountryCode,
                });
              } else if (validPhoneNo) {
                Toast.show({
                  type: ALERT_TYPE.WARNING,
                  title: "Warning",
                  textBody: validPhoneNo,
                });
              } else {
                setUserData((previous) => ({
                  ...previous,
                  countryCode: country ? `+${country.callingCode}` : callingCode,
                  contactNo: phoneNo,
                }));
                navigation.replace("AvatarScreen");
              }
            }}
          >
            <Text className="text-lg font-bold text-[#1C2333]">Next</Text>
          </Pressable>
        </KeyboardAvoidingView>
      </AlertNotificationRoot>
    </SafeAreaView>
  );
}
