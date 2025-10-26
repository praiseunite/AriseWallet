import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Switch,
  ScrollView,
} from "react-native";
import React, { useState } from "react";
import { Link } from "expo-router";

const BiometricSecurityScreen = () => {
  const [biometricsEnabled, setBiometricsEnabled] = useState(false);

  const handleProceed = () => {
    // TODO: Save biometric preference
    console.log("Biometrics enabled:", biometricsEnabled);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Link href="/" style={styles.backButton}>
          &lt;
        </Link>
        <Text style={styles.nextButton}>Next</Text>
      </View>

      <View style={styles.contentContainer}>
        <View style={styles.iconContainer}>
          {/* Padlock Icon - using emoji as placeholder */}
          <Text style={styles.icon}>🔒</Text>
        </View>

        <Text style={styles.title}>Protect your wallet</Text>
        <Text style={styles.description}>
          Adding biometric security to your will ensure that your wallet is
          accessible by only you.
        </Text>

        <View style={styles.toggleContainer}>
          <View style={styles.toggleContent}>
            <Text style={styles.toggleIcon}>👤</Text>
            <Text style={styles.toggleLabel}>Enable biometrics</Text>
          </View>
          <Switch
            style={styles.toggle}
            value={biometricsEnabled}
            onValueChange={setBiometricsEnabled}
            trackColor={{ false: "#444", true: "#FF6B00" }}
            thumbColor={biometricsEnabled ? "#fff" : "#888"}
          />
        </View>
      </View>

      <View style={styles.bottomContainer}>
        <TouchableOpacity style={styles.proceedButton} onPress={handleProceed}>
          <Text style={styles.proceedButtonText}>Proceed</Text>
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  backButton: {
    fontSize: 28,
    color: "#fff",
    fontWeight: "300",
  },
  nextButton: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "600",
  },
  contentContainer: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  iconContainer: {
    marginBottom: 40,
  },
  icon: {
    fontSize: 80,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 12,
    textAlign: "center",
  },
  description: {
    fontSize: 14,
    fontWeight: "400",
    color: "#aaa",
    lineHeight: 20,
    textAlign: "center",
    marginBottom: 40,
  },
  toggleContainer: {
    width: "100%",
    backgroundColor: "#1C1C1C",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  toggleContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  toggleIcon: {
    fontSize: 24,
  },
  toggleLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  toggle: {
    transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }],
  },
  bottomContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  proceedButton: {
    backgroundColor: "#FF6B00",
    borderRadius: 9999,
    paddingVertical: 16,
    alignItems: "center",
  },
  proceedButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
});

export default BiometricSecurityScreen;
