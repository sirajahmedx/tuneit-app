"use client";

import React, { useState, useEffect } from "react";
import { Image } from "react-native";
import { View } from "@/components/ui/view";

const carouselImages = [
  require("@/assets/images/home_01.jpg"),
  require("@/assets/images/home_02.jpg"),
  require("@/assets/images/home_03.jpg"),
  require("@/assets/images/home_04.jpg"),
];

export function ImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselImages.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <View className="absolute top-0 left-0 right-0 bottom-0 overflow-hidden w-screen h-screen">
      {carouselImages.map((source, index) => (
        <View
          key={index}
          className={`absolute top-0 left-0 right-0 bottom-0 transition-opacity duration-1000 ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image source={source} className="w-full h-full" resizeMode="cover" />
        </View>
      ))}
      {/* Dark overlay for content visibility */}
      <View className="absolute top-0 left-0 right-0 bottom-0 bg-black/50" />
    </View>
  );
}
