import { Link } from "expo-router";
import { View, Text, Image, TouchableOpacity } from "react-native";

export default function AcercaDe() {
  return (
    <View className="flex-1 justify-center items-center bg-slate-50 px-6">
      
      <View className="w-full max-w-sm bg-white p-8 rounded-3xl shadow-xl items-center border border-slate-100">
        <Image
          source={require("../assets/logo_funko_2.png")}
          className="w-48 h-20 mb-6"
          resizeMode="contain"
        />
        <Text className="mb-2 font-extrabold text-2xl text-center text-slate-800">
          Acerca de la App
        </Text>
        <Text className="mb-8 text-sm text-center text-slate-500 leading-relaxed">
          Tu tienda especializada en la venta de Funkos Coleccionables. Encuentra tus piezas favoritas en un solo lugar.
        </Text>
        <Link href="/home" asChild>
          <TouchableOpacity className="w-full bg-indigo-600 py-4 rounded-2xl shadow-md active:bg-indigo-700 items-center">
            <Text className="text-white font-bold text-base">Volver al Inicio</Text>
          </TouchableOpacity>
        </Link>
      </View>
      <Text className="absolute bottom-8 text-xs text-slate-400">
        Versión 1.0.0 • FunkoVerse
      </Text>

    </View>
  );
}