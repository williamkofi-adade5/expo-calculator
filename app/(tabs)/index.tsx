import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Index() {
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputDigit = (digit) => {
    if (waitingForOperand) {
      setDisplay(String(digit));
      setWaitingForOperand(false);
    } else {
      setDisplay(display === "0" ? String(digit) : display + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay("0.");
      setWaitingForOperand(false);
      return;
    }
    if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  const clear = () => {
    setDisplay("0");
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const toggleSign = () => {
    setDisplay(String(parseFloat(display) * -1));
  };

  const inputPercent = () => {
    setDisplay(String(parseFloat(display) / 100));
  };

  const calculate = (firstValue, secondValue, op) => {
    switch (op) {
      case "+":
        return firstValue + secondValue;
      case "-":
        return firstValue - secondValue;
      case "×":
        return firstValue * secondValue;
      case "÷":
        return secondValue === 0 ? 0 : firstValue / secondValue;
      default:
        return secondValue;
    }
  };

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display);

    if (previousValue == null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const handleEquals = () => {
    const inputValue = parseFloat(display);
    if (previousValue != null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  const Button = ({ onPress, style, textStyle, children, wide }) => (
    <TouchableOpacity
      style={[styles.button, wide && styles.buttonWide, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.buttonText, textStyle]}>{children}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.displayContainer}>
        <Text style={styles.displayText} numberOfLines={1} adjustsFontSizeToFit>
          {display}
        </Text>
      </View>

      <View style={styles.buttonsContainer}>
        <View style={styles.row}>
          <Button
            onPress={clear}
            style={styles.functionButton}
            textStyle={styles.functionButtonText}
          >
            {previousValue == null && display === "0" ? "AC" : "C"}
          </Button>
          <Button
            onPress={toggleSign}
            style={styles.functionButton}
            textStyle={styles.functionButtonText}
          >
            +/-
          </Button>
          <Button
            onPress={inputPercent}
            style={styles.functionButton}
            textStyle={styles.functionButtonText}
          >
            %
          </Button>
          <Button
            onPress={() => performOperation("÷")}
            style={styles.operatorButton}
          >
            ÷
          </Button>
        </View>

        <View style={styles.row}>
          <Button onPress={() => inputDigit(7)}>7</Button>
          <Button onPress={() => inputDigit(8)}>8</Button>
          <Button onPress={() => inputDigit(9)}>9</Button>
          <Button
            onPress={() => performOperation("×")}
            style={styles.operatorButton}
          >
            ×
          </Button>
        </View>

        <View style={styles.row}>
          <Button onPress={() => inputDigit(4)}>4</Button>
          <Button onPress={() => inputDigit(5)}>5</Button>
          <Button onPress={() => inputDigit(6)}>6</Button>
          <Button
            onPress={() => performOperation("-")}
            style={styles.operatorButton}
          >
            −
          </Button>
        </View>

        <View style={styles.row}>
          <Button onPress={() => inputDigit(1)}>1</Button>
          <Button onPress={() => inputDigit(2)}>2</Button>
          <Button onPress={() => inputDigit(3)}>3</Button>
          <Button
            onPress={() => performOperation("+")}
            style={styles.operatorButton}
          >
            +
          </Button>
        </View>

        <View style={styles.row}>
          <Button onPress={() => inputDigit(0)} wide>
            0
          </Button>
          <Button onPress={inputDecimal}>.</Button>
          <Button onPress={handleEquals} style={styles.operatorButton}>
            =
          </Button>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
    justifyContent: "flex-end",
  },
  displayContainer: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "flex-end",
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  displayText: {
    color: "#fff",
    fontSize: 80,
    fontWeight: "300",
  },
  buttonsContainer: {
    paddingBottom: 20,
    paddingHorizontal: 12,
  },
  row: {
    flexDirection: "row",
    marginBottom: 12,
  },
  button: {
    flex: 1,
    aspectRatio: 1,
    marginHorizontal: 6,
    borderRadius: 999,
    backgroundColor: "#333",
    justifyContent: "center",
    alignItems: "center",
  },
  buttonWide: {
    flex: 2.2,
    aspectRatio: undefined,
    height: 72,
    borderRadius: 36,
    alignItems: "flex-start",
    paddingLeft: 28,
  },
  buttonText: {
    color: "#fff",
    fontSize: 32,
  },
  functionButton: {
    backgroundColor: "#a5a5a5",
  },
  functionButtonText: {
    color: "#000",
  },
  operatorButton: {
    backgroundColor: "#ff9500",
  },
});
