import { useEffect } from "react";
import { BackHandler } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Orientation from "react-native-orientation-locker";
import ImmersiveMode from "react-native-immersive-mode";

export const useFullscreenBackHandler = () => {
  const navigation = useNavigation();

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        navigation.goBack();
        return true;
      }
    );

    Orientation.unlockAllOrientations();
    ImmersiveMode.fullLayout(true);
    ImmersiveMode.setBarMode("Bottom");

    return () => {
      backHandler.remove();
      Orientation.lockToPortrait();
      ImmersiveMode.fullLayout(false);
      ImmersiveMode.setBarMode("Normal");
    };
  }, [navigation]);
};
