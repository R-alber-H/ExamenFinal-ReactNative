import { View, Text, TouchableOpacity } from "react-native";
import { useNetwork } from "@/context/NetworkContext";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import LottieView from 'lottie-react-native';

export default function SinConexion() {
  const { verificarConexion } = useNetwork();

  return (
    <View className="flex-1 justify-center items-center bg-white">
      <View className="w-48 h-48 mb-6">
        <LottieView
          source={require('../assets/animations/SinInternet.json')} 
          autoPlay
          loop
          style={{ width: '100%', height: '100%' }}
        />
      </View>
      <Text className="text-lg font-bold text-gray-700">Sin conexión a internet</Text>
      <Text className="text-sm text-gray-400 mt-2">Revisa tu red e intenta de nuevo</Text>
      <TouchableOpacity className="bg-[#4C5AE0] py-2 px-4 rounded-xl mt-3 flex-row items-center justify-center active:opacity-90"
        onPress={() => verificarConexion()}
      >
        <MaterialCommunityIcons name="refresh" size={16} color="#ffffff" />
        <Text className="text-white font-bold text-xs ml-1">Reintentar</Text>
      </TouchableOpacity>
    </View>
  )
}