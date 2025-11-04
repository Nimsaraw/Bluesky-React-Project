import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Alert,
  StatusBar,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../theme/ThemeProvider";

const CURRENT_USER_ID = "user123";
const CURRENT_USER_NAME = "My Account";

type Status = {
  id: string;
  userId: string;
  name: string;
  image: string;
  time: string;
  seen?: boolean;
};

export default function StatusScreen() {
  const { applied } = useTheme();
  const [myStatus, setMyStatus] = useState<Status | null>(null);
  const [contactStatuses, setContactStatuses] = useState<Status[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<Status | null>(null);

  const colors = {
    background: applied === "dark" ? "#0E1621" : "#FFFFFF",
    card: applied === "dark" ? "#1C2333" : "#F2F2F2",
    text: applied === "dark" ? "#FFFFFF" : "#000000",
    subText: applied === "dark" ? "#A1A1A1" : "#555555",
    accent: "#ffdd57",
  };

  // ✅ Sample statuses (cars + flowers + mountains)
  const sampleStatuses: Status[] = [
    
    
  ];

  useEffect(() => {
    setContactStatuses(sampleStatuses);
  }, []);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permission needed",
        "Allow access to your photos to add a status."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });

    if (!result.canceled) {
      const newStatus: Status = {
        id: Date.now().toString(),
        userId: CURRENT_USER_ID,
        name: CURRENT_USER_NAME,
        image: result.assets[0].uri,
        time: new Date().toLocaleTimeString(),
      };

      setMyStatus(newStatus);
      await AsyncStorage.setItem(
        `status_${CURRENT_USER_ID}`,
        JSON.stringify(newStatus)
      );
    }
  };

  const openStatus = (status: Status) => {
    setSelectedStatus(status);
    setModalVisible(true);
  };

  const closeStatus = () => {
    setSelectedStatus(null);
    setModalVisible(false);
  };

  const renderContactItem = ({ item }: { item: Status }) => (
    <TouchableOpacity
      style={[styles.statusCard, { backgroundColor: colors.card }]}
      onPress={() => openStatus(item)}
    >
      <Image source={{ uri: item.image }} style={styles.statusImage} />
      <View style={styles.statusContent}>
        <Text style={[styles.statusName, { color: colors.text }]}>
          {item.name}
        </Text>
        <Text style={[styles.statusTime, { color: colors.subText }]}>
          {item.time}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <StatusBar
        barStyle={applied === "dark" ? "light-content" : "dark-content"}
      />

      {/* My Status */}
      <TouchableOpacity
        style={[styles.myStatusCard, { backgroundColor: colors.card }]}
        onPress={() => myStatus && openStatus(myStatus)}
      >
        <View style={styles.myStatusImageWrapper}>
          <Image
            source={{ uri: myStatus?.image || "https://via.placeholder.com/70" }}
            style={styles.myStatusImage}
          />
          <TouchableOpacity
            style={[
              styles.addIcon,
              { backgroundColor: colors.accent, borderColor: colors.background },
            ]}
            onPress={pickImage}
          >
            <Ionicons name="add" size={20} color={colors.background} />
          </TouchableOpacity>
        </View>
        <View style={styles.statusContent}>
          <Text style={[styles.statusName, { color: colors.text }]}>
            My Status
          </Text>
          <Text style={[styles.statusTime, { color: colors.subText }]}>
            {myStatus ? myStatus.time : "Tap to add status update"}
          </Text>
        </View>
      </TouchableOpacity>

      {/* 📋 Recent Updates */}
      <Text style={[styles.sectionHeader, { color: colors.accent }]}>
        Recent Updates
      </Text>

      <FlatList
        data={contactStatuses.filter((s) => s.userId !== CURRENT_USER_ID)}
        keyExtractor={(item) => item.id}
        renderItem={renderContactItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />

      {/* 👁️ Status Modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={closeStatus}
      >
        <View style={styles.modalContainer}>
          <TouchableOpacity style={styles.closeButton} onPress={closeStatus}>
            <Ionicons name="close" size={30} color="#fff" />
          </TouchableOpacity>
          {selectedStatus && (
            <>
              <Image
                source={{ uri: selectedStatus.image }}
                style={styles.modalImage}
                resizeMode="contain"
              />
              <Text style={styles.modalText}>{selectedStatus.name}</Text>
              <Text style={styles.modalSubText}>{selectedStatus.time}</Text>
            </>
          )}
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 15 },
  myStatusCard: {
    flexDirection: "row",
    borderRadius: 20,
    padding: 15,
    alignItems: "center",
    marginVertical: 12,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 4,
  },
  myStatusImageWrapper: { position: "relative", marginRight: 15 },
  myStatusImage: { width: 70, height: 70, borderRadius: 35 },
  addIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    borderRadius: 18,
    padding: 4,
    borderWidth: 2,
  },
  statusCard: {
    flexDirection: "row",
    borderRadius: 20,
    padding: 12,
    alignItems: "center",
    marginVertical: 8,
  },
  statusImage: { width: 65, height: 65, borderRadius: 35, marginRight: 15 },
  statusContent: { flex: 1 },
  statusName: { fontSize: 17, fontWeight: "bold" },
  statusTime: { fontSize: 14, marginTop: 3 },
  sectionHeader: { fontSize: 18, fontWeight: "bold", marginVertical: 10 },
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.9)",
    justifyContent: "center",
    alignItems: "center",
  },
  closeButton: { position: "absolute", top: 40, right: 20 },
  modalImage: { width: "90%", height: "70%", borderRadius: 20 },
  modalText: { color: "#fff", marginTop: 10, fontSize: 18, fontWeight: "bold" },
  modalSubText: { color: "#ccc", fontSize: 14 },
});
