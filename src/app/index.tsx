import { StatusBar } from "expo-status-bar"
import { Text, View } from "react-native"
import { withUniwind } from "uniwind"


const StyledText = withUniwind(Text)

export default function App() {
  return (
    <View className="flex-1 bg-white dark:bg-black items-center justify-center px-8">
      <Text className="text-xl dark:text-white text-gray-700 mb-8 text-center leading-relaxed data-disabled:text-red-500" data-disabled={true}>
        Build beautiful apps with
      </Text>

      <StyledText className="text-xl dark:text-white text-gray-700 mb-8 text-center leading-relaxed data-disabled:text-red-500" data-disabled={true}>
        Build beautiful apps with
      </StyledText>

      <Text className="text-xl dark:text-white text-gray-700 mb-8 text-center leading-relaxed aria-disabled:text-blue-500" aria-disabled={true}>
        Build beautiful apps with
      </Text>

      
      <StatusBar style="dark" />
    </View>
  )
}
