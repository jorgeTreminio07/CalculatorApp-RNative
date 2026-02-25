import { Colors } from "@/constants/theme";
import { globalStyles } from "@/styles/global-styles";
import * as Haptics from "expo-haptics";
import React from "react";
import { Pressable, Text } from "react-native";

interface Props {
  label: string;
  onPress: () => void;
  color?: string;
  blackText?: boolean;
  doubleSize?: boolean;
}

const CalculatorButton = ({
  label,
  onPress,
  color = Colors.darkGray,
  blackText = false,
  doubleSize = false,
}: Props) => {
  return (
    <Pressable
      onPress={() => {
        onPress();
        Haptics.selectionAsync();
      }}
      style={({ pressed }) => ({
        ...globalStyles.button,
        backgroundColor: color,
        opacity: pressed ? 0.8 : 1,
        width: doubleSize ? 180 : 80,
      })}
    >
      <Text
        style={{
          ...globalStyles.buttonText,
          color: blackText ? "black" : "white",
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
};

export default CalculatorButton;
