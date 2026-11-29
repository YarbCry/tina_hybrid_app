import { Text, View } from 'react-native';

import { demoColors } from './practice-style';

export function TopicRow({ title }: { title: string }) {
  return (
    <View className="flex-row items-center gap-3 px-4 py-3">
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: demoColors.action }}
      />
      <Text style={{ flex: 1, color: demoColors.ink, fontSize: 16 }}>{title}</Text>
    </View>
  );
}
