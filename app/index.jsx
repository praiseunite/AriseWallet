import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ImageBackground,
  Image,
} from "react-native";
import { Link } from "expo-router";
import styles from "./styles/homeStyles";
import React from "react";

const Home = () => {
  return (
    <View style={styles.container}>
      <View style={styles.topContainer}>
        <ImageBackground
          source={require("./assets/background.png")} // your image path
          style={styles.background}
          resizeMode="cover"
        >
          <View style={styles.overlay} />
        </ImageBackground>
      </View>
      <View style={styles.contentWrapper}>
        <Text style={styles.contentText}>
          <Text style={{ fontWeight: "700", color: "#ffffff" }}>
            Secure. Simple. Bitcoin{" "}
          </Text>
          <Text style={{ fontWeight: "400", color: "#888888" }}>
            made easy.
          </Text>
        </Text>
      </View>

      <View style={styles.bottomLayout}>
        <Text style={styles.bottomText}>
          By tapping any button you agree and consent to our{" "}
          <Text style={{ fontWeight: "700", color: "#ffffff" }}>
            Terms of Services
          </Text>{" "}
          and{" "}
          <Text style={{ fontWeight: "700", color: "#ffffff" }}>
            Privacy Policy.
          </Text>
        </Text>

        <Link href="/recovery-phrase" asChild>
          <TouchableOpacity style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>
              Create new wallet
            </Text>
          </TouchableOpacity>
        </Link>

        <Link href="/input-recovery" asChild>
          <TouchableOpacity style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>
              Import existing wallet
            </Text>
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
};

export default Home;

// {/* <Text style={styles.primaryButtonText}>Create new wallet</Text> */}
// {/* <Text style={styles.secondaryButtonText}>Import existing wallet</Text> */}
