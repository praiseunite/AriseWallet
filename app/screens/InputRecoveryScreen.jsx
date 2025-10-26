import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from "react-native";
import React, { useState } from "react";
import { Link } from "expo-router";

const InputRecoveryScreen = () => {
  const [recoveryPhrase, setRecoveryPhrase] = useState("");

  const handlePaste = () => {
    // TODO: Implement paste functionality
    console.log("Paste recovery phrase");
  };

  const handleContinue = () => {
    if (recoveryPhrase.trim().length > 0) {
      // TODO: Validate recovery phrase
      console.log("Recovery phrase submitted:", recoveryPhrase);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Link href="/" style={styles.backButton}>
          ← Back
        </Link>
      </View>

      <View style={styles.contentContainer}>
        <Text style={styles.title}>Import Existing Wallet</Text>
        <Text style={styles.subtitle}>
          Enter your 12 or 24 word recovery phrase to restore your wallet
        </Text>

        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Paste your recovery phrase here..."
            placeholderTextColor="#666"
            multiline
            numberOfLines={6}
            value={recoveryPhrase}
            onChangeText={setRecoveryPhrase}
          />
        </View>

        <TouchableOpacity style={styles.pasteButton} onPress={handlePaste}>
          <Text style={styles.pasteButtonText}>Paste from Clipboard</Text>
        </TouchableOpacity>

        <Text style={styles.wordCount}>
          {
            recoveryPhrase
              .trim()
              .split(/\s+/)
              .filter((w) => w.length > 0).length
          }{" "}
          words entered
        </Text>
      </View>

      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={[
            styles.continueButton,
            recoveryPhrase.trim().length === 0 && styles.continueButtonDisabled,
          ]}
          onPress={handleContinue}
          disabled={recoveryPhrase.trim().length === 0}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  backButton: {
    fontSize: 16,
    color: "#FF6B00",
    fontWeight: "600",
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "400",
    color: "#aaa",
    marginBottom: 32,
    lineHeight: 20,
  },
  inputWrapper: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#333",
    overflow: "hidden",
    marginBottom: 16,
  },
  input: {
    backgroundColor: "#1C1C1C",
    color: "#fff",
    padding: 16,
    fontSize: 16,
    minHeight: 140,
    textAlignVertical: "top",
  },
  pasteButton: {
    backgroundColor: "#FF6B00",
    borderRadius: 9999,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: "center",
    marginBottom: 20,
  },
  pasteButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
  },
  wordCount: {
    fontSize: 12,
    color: "#888",
    textAlign: "center",
  },
  bottomContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  continueButton: {
    backgroundColor: "#FF6B00",
    borderRadius: 9999,
    paddingVertical: 16,
    alignItems: "center",
  },
  continueButtonDisabled: {
    backgroundColor: "#444",
    opacity: 0.6,
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
});

export default InputRecoveryScreen;
