import React from "react";
import {
  impactAsync,
  AndroidHaptics,
  selectionAsync,
  notificationAsync,
  ImpactFeedbackStyle,
  NotificationFeedbackType,
  performAndroidHapticsAsync,
} from "expo-haptics";
import Haptics from "@mhpdev/react-native-haptics";
import { performanceMeasure } from "./performanceMeasure";
import {
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";

const Home: React.FC = () => {
  const onImpactPress = async () => {
    await performanceMeasure("Impact Heavy", async () => {
      await Haptics.impact("heavy");
    });
  };

  const onNotificationPress = async () => {
    await performanceMeasure("Notification Success", async () => {
      await Haptics.notification("success");
    });
  };

  const onSelectionPress = async () => {
    await performanceMeasure("Selection", async () => {
      await Haptics.selection();
    });
  };

  const onAndroidHapticsPress = async () => {
    await performanceMeasure("Android Haptics", async () => {
      await Haptics.androidHaptics("clock-tick");
    });
  };

  const onExpoImpactPress = async () => {
    await performanceMeasure("Expo Impact Heavy", async () => {
      await impactAsync(ImpactFeedbackStyle.Heavy);
    });
  };

  const onExpoNotificationPress = async () => {
    await performanceMeasure("Expo Notification Success", async () => {
      await notificationAsync(NotificationFeedbackType.Success);
    });
  };

  const onExpoSelectionPress = async () => {
    await performanceMeasure("Expo Selection", async () => {
      await selectionAsync();
    });
  };

  const onExpoAndroidHapticsPress = async () => {
    await performanceMeasure("Expo Android Haptics", async () => {
      await performAndroidHapticsAsync(AndroidHaptics.Clock_Tick);
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={onImpactPress}>
        <Text style={styles.buttonText}>Heavy Impact</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={onNotificationPress}>
        <Text style={styles.buttonText}>Notification Success</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={onSelectionPress}>
        <Text style={styles.buttonText}>Selection</Text>
      </TouchableOpacity>
      {Platform.OS !== "android" ? null : (
        <TouchableOpacity style={styles.button} onPress={onAndroidHapticsPress}>
          <Text style={styles.buttonText}>Android Haptic</Text>
        </TouchableOpacity>
      )}
      <Text>--------------------------------</Text>
      <TouchableOpacity style={styles.button} onPress={onExpoImpactPress}>
        <Text style={styles.buttonText}>Expo Heavy Impact</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={onExpoNotificationPress}>
        <Text style={styles.buttonText}>Expo Notification Success</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={onExpoSelectionPress}>
        <Text style={styles.buttonText}>Expo Selection</Text>
      </TouchableOpacity>
      {Platform.OS !== "android" ? null : (
        <TouchableOpacity
          style={styles.button}
          onPress={onExpoAndroidHapticsPress}
        >
          <Text style={styles.buttonText}>Expo Android Haptic</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    rowGap: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  button: {
    padding: 12.5,
    borderRadius: 5,
    backgroundColor: "skyblue",
  },
  buttonText: {
    fontSize: 22,
    fontWeight: "600",
  },
});
