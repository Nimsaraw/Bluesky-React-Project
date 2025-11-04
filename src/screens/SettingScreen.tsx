import React, { useLayoutEffect } from "react";
import {
  Text,
  TouchableOpacity,
  View,
  StatusBar,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStack } from "../../App";
import { ThemeOption, useTheme } from "../theme/ThemeProvider";

const options: ThemeOption[] = ["light", "dark", "system"];
type SettingScreenProp = NativeStackNavigationProp<RootStack, "SettingScreen">;

export default function SettingScreen() {
  const { preference, applied, setPreference } = useTheme();
  const navigation = useNavigation<SettingScreenProp>();

  // Define theme colors
  const colors = {
    background: applied === "dark" ? "#0E1621" : "#FFFFFF",
    card: applied === "dark" ? "#1C2333" : "#F2F2F2",
    text: applied === "dark" ? "#FFFFFF" : "#000000",
    accent: "#ffdd57",
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      title: "Settings",
      headerStyle: { backgroundColor: colors.background },
      headerTintColor: colors.accent,
    });
  }, [navigation, applied]);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={["top", "bottom", "left", "right"]}
    >
      <StatusBar
        barStyle={applied === "dark" ? "light-content" : "dark-content"}
      />
      <Text style={[styles.title, { color: colors.accent }]}>
        Choose App Theme
      </Text>

      <View style={styles.optionsContainer}>
        {options.map((option) => {
          const isSelected = preference === option;
          return (
            <TouchableOpacity
              key={option}
              style={[
                styles.optionCard,
                {
                  backgroundColor: isSelected ? colors.accent : colors.card,
                },
              ]}
              onPress={() => setPreference(option)}
            >
              <Text
                style={[
                  styles.optionText,
                  { color: isSelected ? colors.background : colors.text },
                ]}
              >
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  optionsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
  },
  optionCard: {
    width: "30%",
    paddingVertical: 15,
    borderRadius: 20,
    marginBottom: 15,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  optionText: {
    fontWeight: "bold",
    fontSize: 16,
  },
});
