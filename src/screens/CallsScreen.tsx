// Updated CallsHistoryScreen with local avatar images
import React from "react";
import {
  View,
  Text,
  SectionList,
  Image,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useTheme } from "../theme/ThemeProvider";

const avatars = [
  require("../../assets/avatar/avatar_1.png"),
  require("../../assets/avatar/avatar_2.png"),
  require("../../assets/avatar/avatar_4.png"),
];

type CallItem = {
  id: string;
  name: string;
  time: string;
  type: "incoming" | "outgoing" | "missed";
  isVideo: boolean;
  avatar: any;
};

const callData: CallItem[] = [
  
];

const groupCalls = (calls: CallItem[]) => {
  const sections: { title: string; data: CallItem[] }[] = [
    { title: "Today", data: [] },
    { title: "Yesterday", data: [] },
    { title: "Earlier", data: [] },
  ];

  calls.forEach((call) => {
    if (call.time.startsWith("Today")) sections[0].data.push(call);
    else if (call.time.startsWith("Yesterday")) sections[1].data.push(call);
    else sections[2].data.push(call);
  });

  return sections.filter((section) => section.data.length > 0);
};

export default function CallsHistoryScreen() {
  const { applied } = useTheme();

  const colors = {
    background: applied === "dark" ? "#0E1621" : "#FFFFFF",
    card: applied === "dark" ? "#1C2333" : "#F2F2F2",
    text: applied === "dark" ? "#FFFFFF" : "#000000",
    subText: applied === "dark" ? "#A1A1A1" : "#555555",
    accent: "#ffdd57",
    separator: applied === "dark" ? "#2a3444" : "#DDD",
  };

  const sections = groupCalls(callData);

  const renderItem = ({ item }: { item: CallItem }) => {
    const typeColors = {
      incoming: "green",
      outgoing: "teal",
      missed: "red",
    };

    return (
      <View style={[styles.callCard, { backgroundColor: colors.card }]}>
        <Image source={item.avatar} style={[styles.avatar, { borderColor: colors.accent }]} />
        <View style={{ flex: 1 }}>
          <Text style={[styles.name, { color: colors.text }]}>{item.name}</Text>
          <View style={styles.detailsRow}>
            <Ionicons
              name={
                item.type === "incoming"
                  ? "arrow-down"
                  : item.type === "outgoing"
                  ? "arrow-up"
                  : "arrow-down"
              }
              size={16}
              color={typeColors[item.type]}
            />
            <Text style={[styles.time, { color: colors.subText }]}>{item.time}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.callIcon}>
          {item.isVideo ? (
            <MaterialIcons name="videocam" size={24} color={colors.accent} />
          ) : (
            <Ionicons name="call-outline" size={22} color={colors.accent} />
          )}
        </TouchableOpacity>
      </View>
    );
  };

  const renderSectionHeader = ({ section }: { section: { title: string } }) => (
    <Text style={[styles.sectionHeader, { color: colors.accent }]}>
      {section.title}
    </Text>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar
        barStyle={applied === "dark" ? "light-content" : "dark-content"}
        backgroundColor={colors.background}
      />

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        ItemSeparatorComponent={() => (
          <View style={[styles.separator, { backgroundColor: colors.separator }]} />
        )}
      />

      <TouchableOpacity style={[styles.fab, { backgroundColor: colors.accent }]}>
        <Ionicons name="call" size={26} color={colors.background} />
        <Ionicons
          name="add"
          size={14}
          color={colors.background}
          style={{ position: "absolute", bottom: 6, right: 6 }}
        />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  callCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 16,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 14,
    borderWidth: 2,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 2,
  },
  detailsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  time: {
    marginLeft: 6,
    fontSize: 14,
  },
  separator: {
    height: 10,
  },
  callIcon: {
    padding: 8,
  },
  fab: {
    position: "absolute",
    bottom: 20,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 6,
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: "bold",
    marginVertical: 10,
  },
});
