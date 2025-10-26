import { StyleSheet, Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 40,
  },

  topContainer: {
    flex: 0.3,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    position: "relative",
  },

  background: {
    position: "absolute",
    left: -60,
    top: 35,
    width: 454.48,
    height: 494,
    opacity: 0.35,
    justifyContent: "center",
    alignItems: "center",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.1)",
  },

  contentWrapper: {
    position: "absolute",
    left: 20,
    top: 424,
    width: 336,
    height: 96,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    backgroundColor: "transparent",
  },

  contentText: {
    fontSize: 39,
    fontWeight: "600",
    lineHeight: 46,
    letterSpacing: 0,
    color: "#ffffff",
    textAlign: "left",
    width: "100%",
  },

  bottomLayout: {
    flex: 0.35,
    flexDirection: "column",
    justifyContent: "flex-start",
    width: "100%",
    paddingHorizontal: 2,
    gap: 14,
    paddingTop: 150,
  },

  bottomText: {
    fontSize: 13,
    fontWeight: "400",
    lineHeight: 19,
    letterSpacing: 0,
    textAlign: "left",
    color: "#999999",
    marginBottom: 16,
  },

  primaryButton: {
    backgroundColor: "#FF6B00",
    borderRadius: 30,
    paddingVertical: 14,
    paddingHorizontal: 24,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    height: 52,
  },
  primaryButtonText: {
    fontWeight: "600",
    fontSize: 16,
    color: "#ffffff",
    textAlign: "center",
  },

  secondaryButton: {
    backgroundColor: "#1a1a1a",
    borderRadius: 30,
    paddingVertical: 14,
    paddingHorizontal: 24,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    height: 52,
  },
  secondaryButtonText: {
    fontWeight: "500",
    fontSize: 16,
    color: "#ffffff",
    textAlign: "center",
  },
});

export default styles;
