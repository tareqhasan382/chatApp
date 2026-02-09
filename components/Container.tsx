import { Platform, StatusBar, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import tw from 'twrnc';
interface Props {
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
  noMarginTop?: boolean;
}

export default function Container({
  children,
  className,
  noPadding,
  noMarginTop,
}: Props) {
  return (
    <SafeAreaView
      style={[
        tw`flex-1`,
        !noPadding && tw`px-2`,
        Platform.OS === 'android' && !noMarginTop ? tw`mt-10` : null,
        className ? tw`${className}` : null,
      ]}
    >
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />
      <View style={tw`flex-1`}>
        {children}
      </View>
    </SafeAreaView>
  );
}
