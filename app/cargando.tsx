import { View, Text } from "react-native";
import LottieView from 'lottie-react-native';
import { useEffect } from "react";
import { router } from "expo-router";

export default function Cargando() {

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/home');
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View className="flex-1 justify-center items-center bg-white">
      <View className="w-48 h-48 mb-2">
        <LottieView
          source={require('../assets/animations/Loading_2.json')}
          autoPlay
          loop
          style={{ width: '100%', height: '100%' }}
        />
      </View>
      <Text className="text-lg font-bold text-gray-700">Verificando Datos</Text>
    </View>
  )
}