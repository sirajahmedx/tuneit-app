import { Button, ButtonText } from "@/components/ui/button";
import { Center } from "@/components/ui/center";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import React from "react";

export default function Home() {
  return (
    <Center className="flex-1 bg-background-50 px-6">
      <VStack
        space="lg"
        className="items-center justify-center w-full max-w-md"
      >
        <Text className="text-4xl font-bold text-center text-typography-900">
          Welcome to TuneIt
        </Text>
        <Text className="text-lg text-center text-typography-600 px-4">
          Connect with verified mechanics instantly. Get your car serviced by
          professionals you can trust.
        </Text>
        <VStack space="md" className="w-full mt-6 items-center">
          <Button className="w-full max-w-xs" size="lg">
            <ButtonText>Sign up as User</ButtonText>
          </Button>
          <Button variant="outline" className="w-full max-w-xs" size="lg">
            <ButtonText>Sign up as Mechanic</ButtonText>
          </Button>
        </VStack>
      </VStack>
    </Center>
  );
}
