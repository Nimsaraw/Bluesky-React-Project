import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";
import { useContext, useState } from "react";
import { useUserRegistration } from "../components/UserContext";
import { validateProfileImage } from "../util/Validation";
import { ALERT_TYPE, Toast } from "react-native-alert-notification";
import { createNewAccount } from "../api/UserService";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { AuthContext } from "../components/AuthProvider";

type AvataScreenProps = NativeStackNavigationProp<RootStack, "AvatarScreen">;

export default function AvatarScreen() {
  const navigation = useNavigation<AvataScreenProps>();
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState<string | null>(null);

  const { userData, setUserData } = useUserRegistration();
  const auth = useContext(AuthContext);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
      setUserData((previous) => ({
        ...previous,
        profileImage: result.assets[0].uri,
      }));
    }
  };

  const avatars = [
    require("../../assets/avatar/avatar_1.png"),
    require("../../assets/avatar/avatar_2.png"),
    require("../../assets/avatar/avatar_3.png"),
    require("../../assets/avatar/avatar_4.png"),
    require("../../assets/avatar/avatar_5.png"),
    require("../../assets/avatar/avatar_6.png"),
  ];

  return (
    <SafeAreaView className="flex-1 bg-[#1C2333]">
      <StatusBar barStyle="light-content" backgroundColor="#1C2333" />
      <View className="flex-1 items-center px-6 py-6">
        
        {/* Header */}
        <View className="items-center">
          <Image
            source={require("../../assets/logo.png")}
            className="h-28 w-28"
            resizeMode="contain"
          />
          <Text className="text-2xl font-bold text-white mt-4">
            Set Your Profile
          </Text>
          <Text className="text-base text-gray-300 mt-1 text-center">
            Upload a profile picture or choose one of our avatars
          </Text>
        </View>

        {/* Profile Image Picker */}
        <View className="mt-10">
          <Pressable
            onPress={pickImage}
            className="h-[140px] w-[140px] rounded-full bg-[#2a3148] justify-center items-center border-4 border-dashed border-[#ffdd57] shadow-md"
          >
            {image ? (
              <Image
                source={{ uri: image }}
                className="h-[140px] w-[140px] rounded-full"
              />
            ) : (
              <View className="items-center">
                <Text className="font-bold text-4xl text-[#ffdd57]">+</Text>
                <Text className="font-semibold text-sm text-white mt-1">
                  Upload
                </Text>
              </View>
            )}
          </Pressable>
        </View>

        {/* Avatar Section */}
        <View className="mt-8 w-full">
          <Text className="text-lg font-semibold text-white text-center mb-3">
            Or choose an avatar
          </Text>
          <FlatList
            data={avatars}
            horizontal
            keyExtractor={(_, index) => index.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => {
                  setImage(Image.resolveAssetSource(item).uri);
                  setUserData((previous) => ({
                    ...previous,
                    profileImage: Image.resolveAssetSource(item).uri,
                  }));
                }}
              >
                <Image
                  source={item}
                  className="h-20 w-20 rounded-full mx-2 border-2 border-[#ffdd57] shadow-sm"
                />
              </TouchableOpacity>
            )}
            contentContainerStyle={{ paddingHorizontal: 12 }}
            showsHorizontalScrollIndicator={false}
          />
        </View>

        {/* Create Account Button */}
        <View className="mt-auto w-full mb-6">
          <Pressable
            disabled={loading}
            onPress={async () => {
              const validProfile = validateProfileImage(
                userData.profileImage
                  ? { uri: userData.profileImage, type: "", fileSize: 0 }
                  : null
              );
              if (validProfile) {
                Toast.show({
                  type: ALERT_TYPE.WARNING,
                  title: "Warning",
                  textBody: "Select a profile image or an avatar",
                });
              } else {
                try {
                  setLoading(true);
                  const response = await createNewAccount(userData);
                  if (response.status) {
                    const id = response.userId;
                    if (auth) {
                      await auth.signUp(String(id));
                    }
                  } else {
                    Toast.show({
                      type: ALERT_TYPE.WARNING,
                      title: "Warning",
                      textBody: response.message,
                    });
                  }
                } catch (error) {
                  console.log(error);
                } finally {
                  setLoading(false);
                }
              }
            }}
            className="h-14 bg-[#ffdd57] rounded-full items-center justify-center shadow-lg"
          >
            {loading ? (
              <ActivityIndicator size="large" color="#1C2333" />
            ) : (
              <Text className="font-bold text-lg text-[#1C2333]">
                Create Account
              </Text>
            )}
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
