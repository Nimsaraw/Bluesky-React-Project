import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StatusBar,
  Text,
  View,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "../../global.css";
import {
  ALERT_TYPE,
  AlertNotificationRoot,
  Toast,
} from "react-native-alert-notification";
import { useTheme } from "../theme/ThemeProvider";
import { FloatingLabelInput } from "react-native-floating-label-input";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { useUserRegistration } from "../components/UserContext";
import { validateFirstName, validateLastName } from "../util/Validation";

type SignUpProps = NativeStackNavigationProp<RootStack, "SignUpScreen">;

export default function SignUpScreen() {
  const navigation = useNavigation<SignUpProps>();
  const { applied } = useTheme();
  const { userData, setUserData } = useUserRegistration();

  const logo =
    applied === "light"
      ? require("../../assets/logo-dark.png")
      : require("../../assets/logo.png");

  const handleContinue = () => {
    const validFirstName = validateFirstName(userData.firstName);
    const validLastName = validateLastName(userData.lastName);

    if (validFirstName) {
      Toast.show({
        type: ALERT_TYPE.WARNING,
        title: "Warning",
        textBody: validFirstName,
      });
    } else if (validLastName) {
      Toast.show({
        type: ALERT_TYPE.WARNING,
        title: "Warning",
        textBody: validLastName,
      });
    } else {
      navigation.navigate("ContactScreen");
    }
  };

  return (
    <AlertNotificationRoot>
      <KeyboardAvoidingView
        behavior={Platform.OS === "android" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "android" ? 100 : 100}
        className="flex-1 bg-[#1C2333]"
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <SafeAreaView className="flex-1 items-center px-6">
            <StatusBar barStyle="light-content" backgroundColor="#1C2333" />

            {/* Logo and Description */}
            <View className="items-center mt-8 px-6">
              <Image source={logo} className="h-28 w-24 mb-4" resizeMode="contain" />
              <Text className="text-lg text-slate-300 text-center font-medium">
                Create your account and start the conversation or{" "}
                <Text
                  className="text-yellow-400 font-bold"
                  onPress={() => navigation.navigate("SignInScreen")}
                >
                  Sign In
                </Text>
              </Text>
            </View>

            {/* Form Card */}
            <View className="bg-[#2A324A] rounded-2xl shadow-md p-5 mt-10 w-full">
              {/* First Name */}
              <View className="w-full my-3">
                <FloatingLabelInput
                  label={userData.firstName ? "" : "First Name"}
                  value={userData.firstName}
                  containerStyles={{
                    borderBottomWidth: 1,
                    borderColor: "#ffdd57",
                    paddingBottom: 6,
                  }}
                  inputStyles={{ color: "white" }}
                  autoCapitalize="words"
                  customLabelStyles={{
                    colorFocused: "#ffdd57",
                    fontSizeFocused: 14,
                  }}
                  onChangeText={(text) =>
                    setUserData((prev) => ({ ...prev, firstName: text }))
                  }
                />
              </View>

              {/* Last Name */}
              <View className="w-full my-3">
                <FloatingLabelInput
                  label={userData.lastName ? "" : "Last Name"}
                  value={userData.lastName}
                  containerStyles={{
                    borderBottomWidth: 1,
                    borderColor: "#ffdd57",
                    paddingBottom: 6,
                  }}
                  inputStyles={{ color: "white" }}
                  autoCapitalize="words"
                  customLabelStyles={{
                    colorFocused: "#ffdd57",
                    fontSizeFocused: 14,
                  }}
                  onChangeText={(text) =>
                    setUserData((prev) => ({ ...prev, lastName: text }))
                  }
                />
              </View>
            </View>

            {/* Continue Button */}
            <View className="mt-10 w-full">
              <Pressable
                className="bg-[#ffdd57] h-14 justify-center items-center rounded-full shadow-md"
                onPress={handleContinue}
              >
                <Text className="text-black font-bold text-lg tracking-wide">
                  Continue
                </Text>
              </Pressable>
            </View>
          </SafeAreaView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </AlertNotificationRoot>
  );
}
