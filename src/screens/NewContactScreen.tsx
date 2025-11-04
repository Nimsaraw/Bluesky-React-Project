import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import {
  Pressable,
  Text,
  TouchableOpacity,
  View,
  Platform,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { useLayoutEffect, useState } from "react";
import { Feather, Ionicons } from "@expo/vector-icons";
import { FloatingLabelInput } from "react-native-floating-label-input";
import CountryPicker, { Country, CountryCode } from "react-native-country-picker-modal";
import {
  validateCountryCode,
  validateFirstName,
  validatePhoneNo,
} from "../util/Validation";
import { ALERT_TYPE, Toast } from "react-native-alert-notification";
import { useSendNewContact } from "../socket/UseSendNewContact";

type NewContacScreenProp = NativeStackNavigationProp<RootStack, "NewContactScreen">;

export default function NewContactScreen() {
  const navigation = useNavigation<NewContacScreenProp>();

  useLayoutEffect(() => {
    navigation.setOptions({
      title: "",
      headerLeft: () => (
        <TouchableOpacity
          style={{ flexDirection: "row", alignItems: "center", gap: 10, marginLeft: 6 }}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back-sharp" size={24} color="#FFFFFF" />
          <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "700" }}>New Contact</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  // --- form state ---
  const [countryCode, setCountryCode] = useState<CountryCode>("LK");
  const [country, setCountry] = useState<Country | null>(null);
  const [showPicker, setShowPicker] = useState<boolean>(false);
  const [callingCode, setCallingCode] = useState("+94");
  const [firstName, setFirstname] = useState("");
  const [lastName, setLastname] = useState("");
  const [phoneNo, setPhoneNo] = useState("");

  const newContact = useSendNewContact();
  const sendNewContact = newContact.sendNewContact;

  const sendData = () => {
    sendNewContact({
      id: 0,
      firstName: firstName,
      lastName: lastName,
      countryCode: callingCode,
      contactNo: phoneNo,
      createdAt: "",
      updatedAt: "",
      status: "",
    });

    resetForm();
  };

  const resetForm = () => {
    setFirstname("");
    setLastname("");
    setPhoneNo("");
    setCallingCode("+94");
    setCountry(null);
    setCountryCode("LK");
  };

  const handleSavePress = () => {
    const firstNameValid = validateFirstName(firstName);
    const lastNameValid = validateFirstName(lastName);
    const countryCodeValid = validateCountryCode(callingCode);
    const phoneNoValid = validatePhoneNo(phoneNo);

    if (firstNameValid) {
      Toast.show({ type: ALERT_TYPE.WARNING, title: "Warning", textBody: firstNameValid });
    } else if (lastNameValid) {
      Toast.show({ type: ALERT_TYPE.WARNING, title: "Warning", textBody: lastNameValid });
    } else if (countryCodeValid) {
      Toast.show({ type: ALERT_TYPE.WARNING, title: "Warning", textBody: countryCodeValid });
    } else if (phoneNoValid) {
      Toast.show({ type: ALERT_TYPE.WARNING, title: "Warning", textBody: phoneNoValid });
    } else {
      sendData();
    }
  };

  const displayedCallingCode = country
    ? `+${country.callingCode?.[0] ?? callingCode.replace("+", "")}`
    : callingCode;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#07121A" }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={{ flex: 1, padding: 20 }}>
            <View
              style={{
                flex: 1,
                backgroundColor: "rgba(255,255,255,0.04)",
                borderRadius: 18,
                padding: 18,
                shadowColor: "#000",
                shadowOpacity: 0.25,
                shadowRadius: 6,
                elevation: 6,
              }}
            >
              {/* Header */}
              <View style={{ alignItems: "center", marginBottom: 14 }}>
                <View
                  style={{
                    width: 84,
                    height: 84,
                    borderRadius: 42,
                    backgroundColor: "#ffdd57",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 10,
                    shadowColor: "#ffdd57",
                    shadowOpacity: 0.25,
                    shadowRadius: 8,
                    elevation: 4,
                  }}
                >
                  <Feather name="user" size={40} color="#07121A" />
                </View>
                <Text style={{ color: "#FFFFFF", fontSize: 20, fontWeight: "700" }}>
                  Create contact
                </Text>
                <Text style={{ color: "#B8C2CE", marginTop: 4 }}>
                  Add a new person to your contacts
                </Text>
              </View>

              {/* Inputs */}
              <View style={{ marginTop: 6 }}>
                {/* First Name */}
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginBottom: 12,
                    backgroundColor: "rgba(255,255,255,0.02)",
                    paddingHorizontal: 12,
                    paddingVertical: 6,
                    borderRadius: 12,
                  }}
                >
                  <Feather name="user" size={20} color="#ffdd57" style={{ marginRight: 10 }} />
                  <View style={{ flex: 1 }}>
                    <FloatingLabelInput
                      label={firstName ? "" : "First name"}
                      value={firstName}
                      onChangeText={(t) => setFirstname(t)}
                      inputStyles={{ color: "#FFFFFF", paddingVertical: 6 }}
                      containerStyles={{ paddingTop: 2 }}
                    />
                  </View>
                </View>

                {/* Last Name */}
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginBottom: 12,
                    backgroundColor: "rgba(255,255,255,0.02)",
                    paddingHorizontal: 12,
                    paddingVertical: 6,
                    borderRadius: 12,
                  }}
                >
                  <Feather name="user" size={20} color="#ffdd57" style={{ marginRight: 10 }} />
                  <View style={{ flex: 1 }}>
                    <FloatingLabelInput
                      label={lastName ? "" : "Last name"}
                      value={lastName}
                      onChangeText={(t) => setLastname(t)}
                      inputStyles={{ color: "#FFFFFF", paddingVertical: 6 }}
                      containerStyles={{ paddingTop: 2 }}
                    />
                  </View>
                </View>

                {/* Country Selector */}
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 12,
                    paddingHorizontal: 12,
                    paddingVertical: 10,
                    borderRadius: 12,
                    backgroundColor: "rgba(255,255,255,0.01)",
                    borderWidth: 1,
                    borderColor: "rgba(255,255,255,0.04)",
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Feather name="globe" size={18} color="#ffdd57" style={{ marginRight: 10 }} />
                    <Text style={{ color: "#FFFFFF", fontWeight: "600" }}>Country</Text>
                  </View>

                  <Pressable onPress={() => setShowPicker(true)} style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                    <CountryPicker
                      withFilter
                      withFlag
                      withCallingCode
                      countryCode={countryCode}
                      onSelect={(c) => {
                        setCountryCode(c.cca2);
                        setCountry(c);
                        if (c.callingCode && c.callingCode.length > 0) {
                          setCallingCode(`+${c.callingCode[0]}`);
                        }
                        setShowPicker(false);
                      }}
                      visible={showPicker}
                      onClose={() => setShowPicker(false)}
                      theme={{
                        onBackgroundTextColor: "#000000",
                        backgroundColor: "#FFFFFF",
                      }}
                    />
                    <Text style={{ color: "#B8C2CE", marginRight: 6 }}>{displayedCallingCode}</Text>
                    <Ionicons name="chevron-down" size={14} color="#B8C2CE" />
                  </Pressable>
                </View>

                {/* Phone */}
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginBottom: 18,
                    backgroundColor: "rgba(255,255,255,0.02)",
                    paddingHorizontal: 12,
                    paddingVertical: 6,
                    borderRadius: 12,
                  }}
                >
                  <Feather name="phone" size={20} color="#ffdd57" style={{ marginRight: 10 }} />
                  <View style={{ minWidth: 76, marginRight: 10, justifyContent: "center" }}>
                    <FloatingLabelInput
                      label=""
                      inputMode="tel"
                      editable={false}
                      value={displayedCallingCode}
                      inputStyles={{ color: "#FFFFFF", paddingVertical: 6 }}
                      containerStyles={{ paddingTop: 0 }}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <FloatingLabelInput
                      label={phoneNo ? "" : "Phone number"}
                      inputMode="tel"
                      value={phoneNo}
                      onChangeText={(t) => setPhoneNo(t)}
                      inputStyles={{ color: "#FFFFFF", paddingVertical: 6 }}
                      containerStyles={{ paddingTop: 2 }}
                    />
                  </View>
                </View>

                {/* Actions */}
                <View style={{ marginTop: 6, alignItems: "center" }}>
                  <Pressable
                    onPress={handleSavePress}
                    style={({ pressed }) => ({
                      height: 56,
                      width: "70%",
                      borderRadius: 28,
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: "#ffdd57",
                      opacity: pressed ? 0.9 : 1,
                      shadowColor: "#ffdd57",
                      shadowOpacity: 0.25,
                      shadowRadius: 8,
                      elevation: 6,
                    })}
                  >
                    <Text style={{ color: "#000000", fontSize: 16, fontWeight: "800" }}>
                      Save contact
                    </Text>
                  </Pressable>

                  {/* Reset button on right */}
                  <View style={{ flexDirection: "row", justifyContent: "flex-end", width: "100%", marginTop: 12 }}>
                    <TouchableOpacity onPress={resetForm}>
                      <Text style={{ color: "#B8C2CE", fontSize: 14, fontWeight: "600" }}>Reset</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
            <View style={{ height: 8 }} />
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
