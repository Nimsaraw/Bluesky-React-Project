import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import {
  FlatList,
  Image,
  Modal,
  Platform,
  Pressable,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useContext, useLayoutEffect, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useChatList } from "../socket/UseChatList";
import { formatChatTime } from "../util/DateFormatter";
import { Chat } from "../socket/chat";
import { AuthContext } from "../components/AuthProvider";
import { useTheme } from "../theme/ThemeProvider"; // ✅ useTheme

type HomeScreenProps = NativeStackNavigationProp<RootStack, "HomeScreen">;

export default function HomeScreen() {
  const navigation = useNavigation<HomeScreenProps>();
  const { applied } = useTheme(); // ✅ theme context
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const chatList = useChatList();
  const [isModalVisible, setModalVisible] = useState(false);
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);
  const auth = useContext(AuthContext);

  // Define theme colors
  const colors = {
    background: applied === "dark" ? "#0E1621" : "#FFFFFF",
    card: applied === "dark" ? "#1C2333" : "#F2F2F2",
    text: applied === "dark" ? "#FFFFFF" : "#000000",
    subText: applied === "dark" ? "#A1A1A1" : "#555555",
    accent: "#ffdd57",
    border: applied === "dark" ? "#444" : "#DDD",
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      header: () => (
        <View
          className={`h-20 justify-between items-center flex-row px-4 shadow-xl ${Platform.OS === "ios" ? "pt-6" : "pt-0"
            }`}
          style={{ backgroundColor: colors.background }}
        >
          <Text
            className="font-extrabold text-2xl tracking-wide"
            style={{ color: colors.accent }}
          >
            BlueSky
          </Text>

          <View className="flex-row items-center space-x-5">
            {/* Search Icon */}
            <TouchableOpacity onPress={() => setShowSearch(!showSearch)}>
              <Ionicons name="search" size={26} color={colors.text} />
            </TouchableOpacity>
            <View className="w-5" />

            {/* Camera Icon */}
            <TouchableOpacity>
              <Ionicons name="camera" size={26} color={colors.text} />
            </TouchableOpacity>
            <View className="w-5" />

            {/* Menu Icon */}
            <TouchableOpacity onPress={() => setModalVisible(true)}>
              <Ionicons name="ellipsis-vertical" size={24} color={colors.text} />
            </TouchableOpacity>
          </View>

          {/* Dropdown Menu */}
          <Modal
            animationType="fade"
            visible={isModalVisible}
            transparent={true}
            onRequestClose={() => setModalVisible(false)}
          >
            <Pressable
              className="flex-1"
              style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
              onPress={() => setModalVisible(false)}
            >
              <Pressable
                className="absolute top-16 right-4 rounded-xl w-60 p-3"
                style={{ backgroundColor: colors.card }}
                onPress={(e) => e.stopPropagation()}
              >
                <TouchableOpacity
                  className="py-3 border-b"
                  style={{ borderColor: colors.border }}
                  onPress={() => {
                    navigation.navigate("SettingScreen");
                    setModalVisible(false);
                  }}
                >
                  <Text
                    className="font-semibold text-lg"
                    style={{ color: colors.text }}
                  >
                    Settings
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  className="py-3 border-b"
                  style={{ borderColor: colors.border }}
                  onPress={() => {
                    navigation.navigate("ProfileScreen");
                    setModalVisible(false);
                  }}
                >
                  <Text
                    className="font-semibold text-lg"
                    style={{ color: colors.text }}
                  >
                    My Profile
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  className="py-3"
                  onPress={() => {
                    if (auth) auth.signOut();
                  }}
                >
                  <Text className="font-semibold text-lg text-red-400">
                    Log Out
                  </Text>
                </TouchableOpacity>
              </Pressable>
            </Pressable>
          </Modal>
        </View>
      ),
    });
  }, [navigation, isModalVisible, showSearch, showUnreadOnly, applied]);

  // Filter chats
  const filteredChats = [...chatList]
    .filter((chat) => {
      const matchesSearch =
        (chat.friendName?.toLowerCase().includes(search.toLowerCase()) ??
          false) ||
        (chat.lastMessage?.toLowerCase().includes(search.toLowerCase()) ??
          false);
      const matchesUnread = showUnreadOnly ? chat.unreadCount > 0 : true;
      return matchesSearch && matchesUnread;
    })
    .sort(
      (a, b) =>
        new Date(b.lastTimeStamp).getTime() -
        new Date(a.lastTimeStamp).getTime()
    );

  const renderItem = ({ item }: { item: Chat }) => (
    <TouchableOpacity
      className="flex-row items-center px-3 py-3 mx-2 my-1 rounded-2xl shadow-md"
      style={{ backgroundColor: colors.card }}
      onPress={() => {
        navigation.navigate("SingleChatScreen", {
          chatId: item.friendId,
          friendName: item.friendName,
          lastSeenTime: formatChatTime(item.lastTimeStamp),
          profileImage: item.profileImage
            ? item.profileImage
            : `https://ui-avatars.com/api/?name=${item.friendName.replace(
              " ",
              "+"
            )}&background=random`,
        });
      }}
    >
      {/* Avatar */}
      <View
        className="h-14 w-14 rounded-full overflow-hidden border"
        style={{ borderColor: colors.accent }}
      >
        <Image
          source={{
            uri: item.profileImage
              ? item.profileImage
              : `https://ui-avatars.com/api/?name=${item.friendName.replace(
                " ",
                "+"
              )}&background=random`,
          }}
          className="h-full w-full"
        />
      </View>

      {/* Chat Details */}
      <View className="flex-1 ml-3">
        <View className="flex-row justify-between items-center">
          <Text
            className="font-bold text-lg"
            numberOfLines={1}
            ellipsizeMode="tail"
            style={{ color: colors.text }}
          >
            {item.friendName}
          </Text>
          <Text className="text-xs" style={{ color: colors.subText }}>
            {formatChatTime(item.lastTimeStamp)}
          </Text>
        </View>
        <View className="flex-row justify-between items-center">
          <Text
            className="flex-1 text-sm"
            numberOfLines={1}
            ellipsizeMode="tail"
            style={{ color: colors.subText }}
          >
            {item.lastMessage}
          </Text>
          {item.unreadCount > 0 && (
            <View className="rounded-full min-w-[24px] h-6 px-2 items-center justify-center ml-2"
              style={{ backgroundColor: colors.accent }}
            >
              <Text className="text-black text-xs font-bold">
                {item.unreadCount}
              </Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: colors.background }}
      edges={["right", "bottom", "left"]}
    >
      <StatusBar
        hidden={false}
        barStyle={applied === "dark" ? "light-content" : "dark-content"}
        backgroundColor={colors.background}
      />

      {/* Search Bar */}
      {showSearch && (
        <View
          className="flex-row items-center mx-3 mt-3 mb-2 rounded-full px-4 py-2 border"
          style={{ backgroundColor: colors.card, borderColor: colors.accent }}
        >
          <Ionicons name="search" size={20} color={colors.text} />
          <TextInput
            className="flex-1 ml-2"
            placeholder="Search chats..."
            placeholderTextColor={colors.subText}
            value={search}
            onChangeText={(text) => setSearch(text)}
            style={{ color: colors.text }}
          />
        </View>
      )}

      {/* Unread Filter */}
      <View className="px-3 py-2">
        <TouchableOpacity
          className="px-5 py-2 rounded-full"
          style={{
            backgroundColor: showUnreadOnly ? colors.accent : colors.card,
          }}
          onPress={() => setShowUnreadOnly(!showUnreadOnly)}
        >
          <Text
            className="font-bold text-center"
            style={{
              color: showUnreadOnly ? "#000" : colors.text,
            }}
          >
            {showUnreadOnly ? "Showing Unread" : "Show Unread Only"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Chat List */}
      <FlatList
        data={filteredChats}
        keyExtractor={(item) => item.friendId.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      {/* Floating Action Button */}
      <TouchableOpacity
        className="absolute bottom-12 right-8 rounded-full p-4"
        style={{
          backgroundColor: colors.accent,
          elevation: 5,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.3,
          shadowRadius: 4,
        }}
        onPress={() => navigation.navigate("NewChatScreen")}
      >
        <Ionicons name="chatbubble-ellipses" size={32} color="black" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}
