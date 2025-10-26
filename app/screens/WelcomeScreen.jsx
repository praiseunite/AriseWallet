import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { Link } from "expo-router";
import React from "react";

const WelcomeScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.topContainer}>
        <Text style={styles.title}>Welcome to Arise Wallet</Text>
        <Text style={styles.subtitle}>Secure. Simple. Bitcoin made easy.</Text>
      </View>

      <View style={styles.contentContainer}>
        {/* Add your welcome content here */}
      </View>

      <View style={styles.bottomContainer}>
        <TouchableOpacity style={styles.primaryButton}>
          <Link href="/create-recovery" style={styles.primaryButtonText}>
            Create New Wallet
          </Link>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton}>
          <Link href="/input-recovery" style={styles.secondaryButtonText}>
            Import Existing Wallet
          </Link>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    paddingHorizontal: 20,
    paddingVertical: 40,
    justifyContent: "space-between",
  },
  topContainer: {
    alignItems: "center",
    marginTop: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#fff",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "400",
    color: "#ccc",
    textAlign: "center",
  },
  contentContainer: {
    flex: 1,
    justifyContent: "center",
  },
  bottomContainer: {
    gap: 16,
  },
  primaryButton: {
    backgroundColor: "#FF6B00",
    borderRadius: 9999,
    paddingVertical: 16,
    paddingHorizontal: 71,
    alignItems: "center",
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  secondaryButton: {
    backgroundColor: "#1C1C1C",
    borderRadius: 9999,
    paddingVertical: 16,
    paddingHorizontal: 71,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#333",
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
});

export default WelcomeScreen;
