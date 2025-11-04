import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import {
  Image,
  Text,
  TouchableOpacity,
  View,
  TextInput,
  Alert,
  ScrollView,
} from "react-native";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { useContext, useLayoutEffect, useState } from "react";
import { useTheme } from "../theme/ThemeProvider";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useUserProfile } from "../socket/UseUserProfile";
import { uploadProfileImage } from "../api/UserService";
import { AuthContext } from "../components/AuthProvider";

type ProfileScreenProp = NativeStackNavigationProp<RootStack, "ProfileScreen">;

export default function ProfileScreen() {
  const navigation = useNavigation<ProfileScreenProp>();
  const { applied } = useTheme();
  const userProfile = useUserProfile();

  useLayoutEffect(() => {
    navigation.setOptions({
      title: "Profile",
      headerStyle: {
        backgroundColor: "#1C2333",
      },
      headerTintColor: "#ffdd57",
      headerTitleStyle: {
        fontWeight: "bold",
        fontSize: 20,
      },
    });
  }, [navigation, applied]);

  const [image, setImage] = useState<string | null>(null);
  const [about, setAbout] = useState<string>("");
  const auth = useContext(AuthContext);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
      uploadProfileImage(String(auth ? auth.userId : 0), result.assets[0].uri);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#1C2333" }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* Profile Card */}
        <View
          style={{
            backgroundColor: "#2A3145",
            borderRadius: 16,
            padding: 20,
            alignItems: "center",
            shadowColor: "#000",
            shadowOpacity: 0.3,
            shadowRadius: 6,
            elevation: 6,
          }}
        >
          {/* Profile Image */}
          <TouchableOpacity onPress={pickImage}>
            {image ? (
              <Image
                source={{ uri: image }}
                style={{
                  width: 120,
                  height: 120,
                  borderRadius: 60,
                  borderWidth: 3,
                  borderColor: "#ffdd57",
                }}
              />
            ) : (
              <Image
                source={{ uri: userProfile?.profileImage }}
                style={{
                  width: 120,
                  height: 120,
                  borderRadius: 60,
                  borderWidth: 3,
                  borderColor: "#ffdd57",
                }}
              />
            )}
            <View
              style={{
                position: "absolute",
                bottom: 5,
                right: 5,
                backgroundColor: "#ffdd57",
                borderRadius: 20,
                padding: 6,
              }}
            >
              <Feather name="camera" size={16} color="#1C2333" />
            </View>
          </TouchableOpacity>

          <Text
            style={{
              color: "#ffdd57",
              fontWeight: "bold",
              fontSize: 20,
              marginTop: 12,
            }}
          >
            {userProfile?.firstName} {userProfile?.lastName}
          </Text>
        </View>

        {/* Info Sections */}
        <View style={{ marginTop: 25 }}>
          {/* Name */}
          <View
            style={{
              backgroundColor: "#2A3145",
              borderRadius: 12,
              padding: 15,
              marginBottom: 15,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Feather name="user" size={22} color="#ffdd57" style={{ marginRight: 12 }} />
            <View>
              <Text style={{ color: "#ffdd57", fontWeight: "bold", fontSize: 16 }}>
                Name
              </Text>
              <Text style={{ color: "#ddd", fontSize: 15 }}>
                {userProfile?.firstName} {userProfile?.lastName}
              </Text>
            </View>
          </View>

          {/* Phone */}
          <View
            style={{
              backgroundColor: "#2A3145",
              borderRadius: 12,
              padding: 15,
              marginBottom: 15,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Feather name="phone" size={22} color="#ffdd57" style={{ marginRight: 12 }} />
            <View>
              <Text style={{ color: "#ffdd57", fontWeight: "bold", fontSize: 16 }}>
                Phone
              </Text>
              <Text style={{ color: "#ddd", fontSize: 15 }}>
                {userProfile?.countryCode} {userProfile?.contactNo}
              </Text>
            </View>
          </View>

          {/* About */}
          <View
            style={{
              backgroundColor: "#2A3145",
              borderRadius: 12,
              padding: 15,
              marginBottom: 15,
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 8 }}>
              <Feather name="info" size={22} color="#ffdd57" style={{ marginRight: 12 }} />
              <Text style={{ color: "#ffdd57", fontWeight: "bold", fontSize: 16 }}>
                About
              </Text>
            </View>
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: "#ffdd57",
                borderRadius: 8,
                padding: 10,
                fontSize: 15,
                color: "#ffdd57",
              }}
              placeholder="Write something about yourself..."
              placeholderTextColor="#aaa"
              value={about}
              onChangeText={setAbout}
              multiline
            />
          </View>
        </View>

        {/* Save Button */}
        <TouchableOpacity
          style={{
            backgroundColor: "#ffdd57",
            borderRadius: 10,
            padding: 14,
            alignItems: "center",
            marginTop: 10,
          }}
          onPress={() => Alert.alert("Saved", `Your About: ${about}`)}
        >
          <Text style={{ color: "#1C2333", fontWeight: "bold", fontSize: 18 }}>
            Save Changes
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
