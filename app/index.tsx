import CalculatorButton from "@/components/CalculatorButton";
import { ThemeText } from "@/components/ThemeText";
import { Colors } from "@/constants/theme";
import { useCalculator } from "@/hooks/useCalculator";
import { globalStyles } from "@/styles/global-styles";
import React from "react";
import { View } from "react-native";

const CalculatorApp = () => {
  const {
    formula,
    number,
    prevNumber,
    buildNumber,
    Clean,
    toggleSign,
    deleteLastNumber,
    divideOperation,
    addOperation,
    subtractOperation,
    multiplyOperation,
    calculateSubResult,
    calculateResult,
  } = useCalculator();

  return (
    <View style={globalStyles.calculatorContainer}>
      {/* Resultados */}
      <View style={{ paddingHorizontal: 30, paddingBottom: 20 }}>
        <ThemeText variant="h1">{formula}</ThemeText>

        {formula == prevNumber ? (
          <ThemeText variant="h2"> </ThemeText>
        ) : (
          <ThemeText variant="h2">{prevNumber}</ThemeText>
        )}
      </View>

      {/* Botones */}
      <View style={globalStyles.row}>
        <CalculatorButton
          label="C"
          onPress={Clean}
          blackText
          color={Colors.lightGray}
        />
        <CalculatorButton
          label="+/-"
          onPress={toggleSign}
          blackText
          color={Colors.lightGray}
        />
        <CalculatorButton
          label="del"
          onPress={deleteLastNumber}
          blackText
          color={Colors.lightGray}
        />
        <CalculatorButton
          label="/"
          onPress={divideOperation}
          color={Colors.orange}
        />
      </View>

      <View style={globalStyles.row}>
        <CalculatorButton
          label="7"
          onPress={() => buildNumber("7")}
          color={Colors.darkGray}
        />
        <CalculatorButton
          label="8"
          onPress={() => buildNumber("8")}
          color={Colors.darkGray}
        />
        <CalculatorButton
          label="9"
          onPress={() => buildNumber("9")}
          color={Colors.darkGray}
        />
        <CalculatorButton
          label="X"
          onPress={multiplyOperation}
          color={Colors.orange}
        />
      </View>

      <View style={globalStyles.row}>
        <CalculatorButton
          label="4"
          onPress={() => buildNumber("4")}
          color={Colors.darkGray}
        />
        <CalculatorButton
          label="5"
          onPress={() => buildNumber("5")}
          color={Colors.darkGray}
        />
        <CalculatorButton
          label="6"
          onPress={() => buildNumber("6")}
          color={Colors.darkGray}
        />
        <CalculatorButton
          label="-"
          onPress={subtractOperation}
          color={Colors.orange}
        />
      </View>

      <View style={globalStyles.row}>
        <CalculatorButton
          label="1"
          onPress={() => buildNumber("1")}
          color={Colors.darkGray}
        />
        <CalculatorButton
          label="2"
          onPress={() => buildNumber("2")}
          color={Colors.darkGray}
        />
        <CalculatorButton
          label="3"
          onPress={() => buildNumber("3")}
          color={Colors.darkGray}
        />
        <CalculatorButton
          label="+"
          onPress={addOperation}
          color={Colors.orange}
        />
      </View>

      <View style={globalStyles.row}>
        <CalculatorButton
          label="0"
          onPress={() => buildNumber("0")}
          doubleSize
          color={Colors.darkGray}
        />
        <CalculatorButton
          label="."
          onPress={() => buildNumber(".")}
          color={Colors.darkGray}
        />
        <CalculatorButton
          label="="
          onPress={calculateResult}
          color={Colors.orange}
        />
      </View>
    </View>
  );
};

export default CalculatorApp;
