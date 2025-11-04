import { useEffect } from "react";
import { Image, StatusBar, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withRepeat,
  withSequence,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStack } from "../../App";
import { useTheme } from "../theme/ThemeProvider";
import { useWebSocketPing } from "../socket/UseWebSocketPing";
import { Ionicons } from "@expo/vector-icons";

type Props = NativeStackNavigationProp<RootStack, "SplashScreen">;

export default function SplashScreen() {
  const navigation = useNavigation<Props>();
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.8);
  const float = useSharedValue(0);

  useWebSocketPing(60000);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 2000 });
    scale.value = withTiming(1, { duration: 2000 });
    float.value = withRepeat(
      withSequence(
        withTiming(-20, { duration: 2500 }),
        withTiming(0, { duration: 2500 })
      ),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  const floatStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: float.value }],
  }));

  const { applied } = useTheme();
  const logo =
    applied === "light"
      ? require("../../assets/logo-dark.png")
      : require("../../assets/logo.png");

  const backgroundColor = "#1f2937"; // modern dark background

  return (
    <SafeAreaView
      className="flex-1 justify-center items-center"
      style={{ backgroundColor }}
    >
      <StatusBar hidden />

      {/* Chat icon with watermark */}
      <Animated.View
        style={[
          floatStyle,
          {
            position: "absolute",
            top: "20%",
            right: "20%",
            transform: [{ rotate: "-5deg" }],
          },
        ]}
      >
        <View style={{ position: "relative" }}>
          <Ionicons name="chatbubble-ellipses-outline" size={90} color="#57f0ff" />
          {/* Watermark overlay */}
         
        </View>
      </Animated.View>

      {/* Other chat icons */}
      <Animated.View
        style={[
          floatStyle,
          {
            position: "absolute",
            top: 50,
            left: 20,
            transform: [{ rotate: "-10deg" }],
          },
        ]}
      >
        <Ionicons name="chatbubble-ellipses-outline" size={80} color="#ffdd57" />
      </Animated.View>

      <Animated.View
        style={[
          floatStyle,
          {
            position: "absolute",
            bottom: 140,
            right: 50,
            transform: [{ rotate: "15deg" }],
          },
        ]}
      >
        <Ionicons name="chatbubble-ellipses-outline" size={100} color="#ff6f61" />
      </Animated.View>

      <Animated.View
        style={[
          floatStyle,
          {
            position: "absolute",
            bottom: 80,
            left: "25%",
            transform: [{ rotate: "20deg" }],
          },
        ]}
      >
        <Ionicons name="chatbubble-ellipses-outline" size={60} color="#9b59b6" />
      </Animated.View>

      {/* Logo */}
      <Animated.View
        style={[
          animatedStyle,
          {
            backgroundColor,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.6,
            shadowRadius: 20,
          },
        ]}
      >
        <Image
          source={logo}
          style={{ width: 280, height: 160, resizeMode: "contain" }}
        />
      </Animated.View>

      {/* Connecting text */}
      <Animated.View style={[{ marginTop: 30 }, animatedStyle]}>
        <Text className="text-xl font-bold text-gray-200">
          Connecting to Bluesky…
        </Text>
      </Animated.View>

      {/* Footer */}
      <View className="absolute bottom-10 items-center">
        <Text className="text-xs text-gray-400">
          APP BY: {process.env.EXPO_PUBLIC_APP_OWNER}
        </Text>
        <Text className="text-xs text-gray-400">
          VERSION: {process.env.EXPO_PUBLIC_APP_VERSION}
        </Text>
      </View>
    </SafeAreaView>
  );
}
