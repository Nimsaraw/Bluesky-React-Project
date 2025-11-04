import {
  NativeStackScreenProps,
} from "@react-navigation/native-stack";
import {
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { useLayoutEffect, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useSingleChat } from "../socket/UseSingleChat";
import { Chat } from "../socket/chat";
import { formatChatTime } from "../util/DateFormatter";
import { useSendChat } from "../socket/UseSendChat";

type SingleChatScreenProps = NativeStackScreenProps<
  RootStack,
  "SingleChatScreen"
>;

export default function SingleChatScreen({ route, navigation }: SingleChatScreenProps) {
  const { chatId, friendName, lastSeenTime, profileImage } = route.params;
  const singleChat = useSingleChat(chatId);
  const messages = singleChat.messages;
  const friend = singleChat.friend;
  const sendMessage = useSendChat();
  const [input, setInput] = useState("");

  // NEW: modal state for profile image
  const [modalVisible, setModalVisible] = useState(false);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: "",
      headerStyle: { backgroundColor: "#0E1621" },
      headerTintColor: "#fff",
      headerLeft: () => (
        <View className="flex-row items-center gap-2">
          <TouchableOpacity
            className="justify-center items-center"
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back-sharp" size={24} color="white" />
          </TouchableOpacity>
          <TouchableOpacity
            className="h-12 w-12 rounded-full justify-center items-center"
            onPress={() => setModalVisible(true)} // Open profile image modal
          >
            <Image
              source={{ uri: profileImage }}
              className="h-12 w-12 rounded-full"
            />
          </TouchableOpacity>
          <View className="space-y-1">
            <Text className="font-bold text-lg text-white">
              {friend ? friend.firstName + " " + friend.lastName : friendName}
            </Text>
            <Text className="italic text-xs text-gray-400">
              {friend?.status === "ONLINE"
                ? "Online"
                : `Last seen ${formatChatTime(friend?.updatedAt ?? "")}`}
            </Text>
          </View>
        </View>
      ),
      headerRight: () => (
        <TouchableOpacity>
          <Ionicons name="ellipsis-vertical" size={24} color="white" />
        </TouchableOpacity>
      ),
    });
  }, [navigation, friend]);

  const renderItem = ({ item }: { item: Chat }) => {
    const isMe = item.from.id !== chatId;
    return (
      <View
        className={`my-1 px-3 py-2 max-w-[75%] ${
          isMe
            ? "self-end bg-[#005C4B] rounded-tl-xl rounded-bl-xl rounded-br-xl"
            : "self-start bg-[#202C33] rounded-tr-xl rounded-bl-xl rounded-br-xl"
        }`}
      >
        <Text className="text-white text-base">{item.message}</Text>
        <View className="flex-row justify-end items-center mt-1">
          <Text className="text-gray-300 italic text-xs me-2">
            {formatChatTime(item.createdAt)}
          </Text>
          {isMe && (
            <Ionicons
              name={
                item.status === "READ"
                  ? "checkmark-done-sharp"
                  : item.status === "DELIVERED"
                  ? "checkmark-done-sharp"
                  : "checkmark"
              }
              size={18}
              color={item.status === "READ" ? "#34B7F1" : "#9ca3af"}
            />
          )}
        </View>
      </View>
    );
  };

  const handleSendChat = () => {
    if (!input.trim()) return;
    sendMessage(chatId, input);
    setInput("");
  };

  return (
    <SafeAreaView className="flex-1 bg-[#0B141A]" edges={["right", "bottom", "left"]}>
      <StatusBar barStyle="light-content" backgroundColor="#0E1621" />
      <KeyboardAvoidingView
        className="flex-1"
        keyboardVerticalOffset={Platform.OS === "android" ? 0 : 50}
        behavior={Platform.OS === "android" ? "padding" : "height"}
      >
        <FlatList
          data={messages}
          renderItem={renderItem}
          className="px-3 flex-1"
          inverted
          keyExtractor={(_, index) => index.toString()}
          contentContainerStyle={{ paddingBottom: 60 }}
        />

        {/* --- Updated Bottom Chat Bar --- */}
        <View className="flex-row items-center px-3 py-2 bg-[#0E1621]">
          <TouchableOpacity className="p-2">
            <Ionicons name="happy-outline" size={24} color="#B0B3B8" />
          </TouchableOpacity>

          <TextInput
            value={input}
            onChangeText={setInput}
            multiline
            placeholder="Message"
            placeholderTextColor="#B0B3B8"
            className="flex-1 mx-2 text-base text-white px-4 py-2 bg-[#1E2732] rounded-full"
          />

          {input.trim() ? (
            <TouchableOpacity
              className="p-2 bg-green-600 rounded-full ml-1"
              onPress={handleSendChat}
            >
              <Ionicons name="send" size={20} color="white" />
            </TouchableOpacity>
          ) : (
            <>
              <TouchableOpacity className="p-2">
                <Ionicons name="attach-outline" size={22} color="#B0B3B8" />
              </TouchableOpacity>
              <TouchableOpacity className="p-2">
                <Ionicons name="mic-outline" size={24} color="#B0B3B8" />
              </TouchableOpacity>
            </>
          )}
        </View>
      </KeyboardAvoidingView>

      {/* --- Profile Image Modal --- */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={{ flex: 1, backgroundColor: "#000", justifyContent: "center", alignItems: "center" }}>
          <TouchableOpacity
            style={{ position: "absolute", top: 50, left: 20 }}
            onPress={() => setModalVisible(false)}
          >
            <Ionicons name="arrow-back" size={30} color="#fff" />
          </TouchableOpacity>
          <Image
            source={{ uri: profileImage }}
            style={{ width: "90%", height: "70%", borderRadius: 15 }}
            resizeMode="contain"
          />
        </View>
      </Modal>
    </SafeAreaView>
  );
}
