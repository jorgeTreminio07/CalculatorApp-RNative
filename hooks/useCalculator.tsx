import { useEffect, useRef, useState } from "react";

enum Operator {
  add = "+",
  subtract = "-",
  multiply = "x",
  divide = "/",
}

export const useCalculator = () => {
  const [formula, setFormula] = useState("0");

  const [number, setNumber] = useState("0");
  const [prevNumber, setPrevNumber] = useState("0");

  const lastOperation = useRef<Operator>(undefined);

  useEffect(() => {
    if (lastOperation.current) {
      const firstFormulaPart = formula.split(" ").at(0);
      setFormula(`${firstFormulaPart} ${lastOperation.current} ${number}`);
    } else {
      setFormula(number);
    }
  }, [number]);

  useEffect(() => {
    //calcular subresultado
    const subResult = calculateSubResult();
    setPrevNumber(String(subResult));
  }, [formula]);

  const toggleSign = () => {
    if (number.includes("-")) {
      setNumber(number.replace("-", ""));
    } else {
      setNumber("-" + number);
    }
  };

  const deleteLastNumber = () => {
    let currentSing = "";
    let temporalNumber = number;

    if (number.includes("-")) {
      currentSing = "-";
      temporalNumber = number.substring(1);
    }

    if (temporalNumber.length > 1) {
      return setNumber(currentSing + temporalNumber.slice(0, -1));
    }

    setNumber("0");
  };

  const Clean = () => {
    setNumber("0");
    setPrevNumber("0");
    setFormula("0");
    lastOperation.current = undefined;
  };

  const buildNumber = (numberString: string) => {
    console.log(numberString);
    if (number.includes(".") && numberString === ".") return;
    if (number.startsWith("0") || number === "0" || number.startsWith("-0")) {
      if (numberString === ".") {
        return setNumber(number + numberString);
      }

      if (numberString === "0" && number.includes(".")) {
        return setNumber(number + numberString);
      }

      if (numberString !== "0" && !number.includes(".")) {
        return setNumber(numberString);
      }

      if (numberString === "0" && !number.includes(".")) {
        return;
      }
    }
    setNumber(number + numberString);
  };

  const setLastNUmber = () => {
    calculateResult();
    if (number.endsWith(".")) {
      setNumber(number.slice(0, -1));
    }

    setPrevNumber(number);
    setNumber("0");
  };

  const divideOperation = () => {
    setLastNUmber();
    lastOperation.current = Operator.divide;
  };

  const multiplyOperation = () => {
    setLastNUmber();
    lastOperation.current = Operator.multiply;
  };

  const subtractOperation = () => {
    setLastNUmber();
    lastOperation.current = Operator.subtract;
  };

  const addOperation = () => {
    setLastNUmber();
    lastOperation.current = Operator.add;
  };

  const calculateSubResult = () => {
    const [firstValue, Operation, secondValue] = formula.split(" ");

    const num1 = Number(firstValue);
    const num2 = Number(secondValue);

    if (isNaN(num2)) return num1;

    switch (Operation) {
      case Operator.add:
        return num1 + num2;
      case Operator.subtract:
        return num1 - num2;
      case Operator.multiply:
        return num1 * num2;
      case Operator.divide:
        return num1 / num2;
      default:
        throw new Error("Operation is not valid");
    }
  };

  const calculateResult = () => {
    const result = calculateSubResult();
    setFormula(String(result));

    lastOperation.current = undefined;

    setPrevNumber("0");
  };

  return {
    // Properties
    formula,
    number,
    prevNumber,

    // Methods
    buildNumber,
    Clean,
    toggleSign,
    deleteLastNumber,
    divideOperation,
    multiplyOperation,
    subtractOperation,
    addOperation,
    calculateSubResult,
    calculateResult,
  };
};
