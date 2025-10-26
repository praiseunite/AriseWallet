import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import React, { useState } from "react";
import { Link } from "expo-router";

const RecoveryPhraseScreen = () => {
  // TODO: Replace with actual generated phrase
  const recoveryPhrase = [
    "abandon",
    "ability",
    "able",
    "about",
    "above",
    "absent",
    "absorb",
    "abstract",
    "abuse",
    "access",
    "accident",
    "account",
  ];

  const [copied, setCopied] = useState(false);
  const [acknowledgedSecurity, setAcknowledgedSecurity] = useState(false);
  const [acknowledgedBackup, setAcknowledgedBackup] = useState(false);

  const handleCopy = () => {
    // TODO: Implement clipboard copy
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleComplete = () => {
    if (acknowledgedSecurity && acknowledgedBackup) {
      // TODO: Navigate to next screen
      console.log("Recovery phrase setup complete");
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Your Recovery Phrase</Text>
        <Text style={styles.subtitle}>
          Write down these 12 words in order. Keep them safe and never share
          them.
        </Text>
      </View>

      <View style={styles.warningBox}>
        <Text style={styles.warningTitle}>⚠️ Important</Text>
        <Text style={styles.warningText}>
          Anyone with access to these words can control your wallet and steal
          your funds.
        </Text>
      </View>

      <View style={styles.phraseContainer}>
        {recoveryPhrase.map((word, index) => (
          <View key={index} style={styles.wordBox}>
            <Text style={styles.wordIndex}>{index + 1}.</Text>
            <Text style={styles.word}>{word}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity
        style={[styles.copyButton, copied && styles.copyButtonActive]}
        onPress={handleCopy}
      >
        <Text style={styles.copyButtonText}>
          {copied ? "✓ Copied" : "Copy Phrase"}
        </Text>
      </TouchableOpacity>

      <View style={styles.checkboxContainer}>
        <TouchableOpacity
          style={styles.checkbox}
          onPress={() => setAcknowledgedSecurity(!acknowledgedSecurity)}
        >
          <View
            style={[
              styles.checkboxBox,
              acknowledgedSecurity && styles.checkboxBoxChecked,
            ]}
          >
            {acknowledgedSecurity && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <Text style={styles.checkboxText}>
            I understand this phrase is the only way to recover my wallet
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.checkbox}
          onPress={() => setAcknowledgedBackup(!acknowledgedBackup)}
        >
          <View
            style={[
              styles.checkboxBox,
              acknowledgedBackup && styles.checkboxBoxChecked,
            ]}
          >
            {acknowledgedBackup && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <Text style={styles.checkboxText}>
            I have securely backed up my recovery phrase
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={[
            styles.completeButton,
            (!acknowledgedSecurity || !acknowledgedBackup) &&
              styles.completeButtonDisabled,
          ]}
          onPress={handleComplete}
          disabled={!acknowledgedSecurity || !acknowledgedBackup}
        >
          <Text style={styles.completeButtonText}>Continue</Text>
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
    paddingVertical: 30,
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
    lineHeight: 20,
  },
  warningBox: {
    marginHorizontal: 20,
    marginBottom: 24,
    backgroundColor: "#2a1a00",
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#FF6B00",
    padding: 16,
  },
  warningTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FF6B00",
    marginBottom: 8,
  },
  warningText: {
    fontSize: 13,
    color: "#ccc",
    lineHeight: 18,
  },
  phraseContainer: {
    marginHorizontal: 20,
    marginBottom: 24,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  wordBox: {
    width: "48%",
    backgroundColor: "#1C1C1C",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#333",
    padding: 12,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  wordIndex: {
    fontSize: 12,
    color: "#888",
    fontWeight: "600",
    marginRight: 8,
    minWidth: 20,
  },
  word: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
    flex: 1,
  },
  copyButton: {
    marginHorizontal: 20,
    marginBottom: 24,
    backgroundColor: "#FF6B00",
    borderRadius: 9999,
    paddingVertical: 12,
    alignItems: "center",
  },
  copyButtonActive: {
    backgroundColor: "#00a86b",
  },
  copyButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
  },
  checkboxContainer: {
    marginHorizontal: 20,
    marginBottom: 24,
    gap: 16,
  },
  checkbox: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  checkboxBox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#444",
    marginRight: 12,
    marginTop: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxBoxChecked: {
    backgroundColor: "#FF6B00",
    borderColor: "#FF6B00",
  },
  checkmark: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
  },
  checkboxText: {
    fontSize: 14,
    color: "#ccc",
    flex: 1,
    lineHeight: 20,
  },
  bottomContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  completeButton: {
    backgroundColor: "#FF6B00",
    borderRadius: 9999,
    paddingVertical: 16,
    alignItems: "center",
  },
  completeButtonDisabled: {
    backgroundColor: "#444",
    opacity: 0.6,
  },
  completeButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
});

export default RecoveryPhraseScreen;
