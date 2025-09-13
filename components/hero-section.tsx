"use client";

import React from "react";
import { View } from "@/components/ui/view";
import { Text } from "@/components/ui/text";
import { Button, ButtonText } from "@/components/ui/button";
import { useThemeColor } from "./Themed";
import { useRouter } from "expo-router";

export function HeroSection() {
  const router = useRouter();

  const handleSignUp = (role: string) => {
    // For now, navigate to tabs to show the functionality
    router.push("/tabs/tab1");
  };

  // Use white/light colors for text visibility over dark image overlay
  const titleColor = "white";
  const subtitleColor = "rgba(255, 255, 255, 0.9)";
  const primaryButtonBg = useThemeColor({}, "tint");
  const secondaryButtonBorder = useThemeColor({}, "tint");
  const secondaryButtonTextColor = useThemeColor({}, "tint");

  return (
    <View className="absolute inset-0 z-10 justify-center items-center w-screen h-screen px-4">
      <View className="max-w-md items-center">
        <Text className="text-4xl font-bold text-center mb-6 text-white drop-shadow-lg">
          Welcome to TuneIt
        </Text>
        <Text className="text-lg text-center mb-10 px-4 text-white/90 drop-shadow-md">
          Connect with verified mechanics instantly.
        </Text>
        <View className="flex-col gap-6 items-center mt-5">
          <Button
            size="lg"
            className="min-w-50 px-8 py-4 rounded-lg"
            style={{ backgroundColor: primaryButtonBg }}
            onPress={() => handleSignUp("User")}
          >
            <ButtonText className="text-base font-semibold text-center text-white">
              Sign up as User
            </ButtonText>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="min-w-50 px-8 py-4 rounded-lg border-2"
            style={{
              borderColor: secondaryButtonBorder,
              backgroundColor: "transparent",
            }}
            onPress={() => handleSignUp("Mechanic")}
          >
            <ButtonText
              className="text-base font-semibold text-center"
              style={{ color: secondaryButtonTextColor }}
            >
              Sign up as Mechanic
            </ButtonText>
          </Button>
        </View>
      </View>
    </View>
  );
}
