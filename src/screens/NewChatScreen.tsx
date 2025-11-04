import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useLayoutEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import {
  FlatList,
  Image,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { User } from "../socket/chat";
import { useUserList } from "../socket/UseUserList";

type NewChatScreenProp = NativeStackNavigationProp<RootStack, "NewChatScreen">;

export default function NewChatScreen() {
  const navigation = useNavigation<NewChatScreenProp>();
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const users = useUserList();

  useLayoutEffect(() => {
    navigation.setOptions({
      title: "",
      
      headerLeft: () => (
        <View className="flex-row items-center gap-x-3">
          <TouchableOpacity
            className="justify-center items-center rounded-full bg-[#1B2430] p-2"
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back-sharp" size={22} color="#ffdd57" />
          </TouchableOpacity>
          <View>
            <Text className="text-lg font-bold text-black">Contacts</Text>
            <Text className="text-xs text-gray-800">{users.length} total</Text>
          </View>
        </View>
      ),
      headerRight: () => (
        <TouchableOpacity
          className="mr-3 rounded-full bg-[#1B2430] p-2"
          onPress={() => setShowSearch((prev) => !prev)}
        >
          <Ionicons name="search" size={20} color="#ffdd57" />
        </TouchableOpacity>
      ),
    });
  }, [navigation, users]);

  const renderItem = ({ item }: { item: User }) => (
    <TouchableOpacity
      className="flex-row items-center bg-[#1B2430] mx-3 mb-3 rounded-2xl p-3 shadow-md"
      onPress={() =>
        navigation.replace("SingleChatScreen", {
          chatId: item.id,
          friendName: `${item.firstName} ${item.lastName}`,
          lastSeenTime: item.updatedAt,
          profileImage: item.profileImage
            ? item.profileImage
            : `https://ui-avatars.com/api/?name=${item.firstName}+${item.lastName}&background=random`,
        })
      }
    >
      <Image
        source={{
          uri: item.profileImage
            ? item.profileImage
            : `https://ui-avatars.com/api/?name=${item.firstName}+${item.lastName}&background=random`,
        }}
        className="h-14 w-14 rounded-full border-2 border-[#ffdd57]"
      />
      <View className="ml-4 flex-1">
        <Text className="text-white font-bold text-lg">
          {item.firstName} {item.lastName}
        </Text>
        <Text className="text-sm text-gray-400 italic">
          {item.status === "ACTIVE"
            ? "Message Now"
            : "Hey there! I am using ChatApp"}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const filterdUsers = [...users]
    .filter(
      (user) =>
        user.firstName.toLowerCase().includes(search.toLowerCase()) ||
        user.lastName.toLowerCase().includes(search.toLowerCase()) ||
        user.contactNo.includes(search)
    )
    .sort((a, b) => a.firstName.localeCompare(b.firstName));

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: "#0E1621" }}
      edges={["right", "bottom", "left"]}
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor="#0E1621"
        translucent={false}
      />

      <View className="flex-1">
        {/* Search Bar */}
        {showSearch && (
          <View className="flex-row items-center mx-3 mt-3 bg-[#1B2430] rounded-full px-4 h-12 border-2 border-[#ffdd57]">
            <Ionicons name="search" size={18} color="#ffdd57" />
            <TextInput
              className="flex-1 ml-2 text-white text-base"
              placeholder="Search contacts"
              placeholderTextColor="gray"
              value={search}
              onChangeText={(text) => setSearch(text)}
              autoFocus
            />
          </View>
        )}

        {/* Add New Contact */}
        <TouchableOpacity
          className="flex-row items-center mx-3 my-4 bg-[#ffdd57] rounded-2xl p-3"
          onPress={() => navigation.navigate("NewContactScreen")}
        >
          <View className="w-12 h-12 rounded-full bg-white justify-center items-center">
            <Feather name="user-plus" size={22} color="#0E1621" />
          </View>
          <Text className="ml-3 text-lg font-bold text-[#0E1621]">
            Add New Contact
          </Text>
        </TouchableOpacity>

        {/* Contact List */}
        <FlatList
          data={filterdUsers}
          renderItem={renderItem}
          keyExtractor={(_, index) => index.toString()}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </View>
    </SafeAreaView>
  );
}
