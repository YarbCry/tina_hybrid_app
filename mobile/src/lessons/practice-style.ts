import type { ViewStyle } from 'react-native';

export const demoColors = {
  ink: '#231C36',
  muted: '#504762',
  action: '#573894',
  tint: '#E7DFF3',
  canvas: '#F4F1FA',
  line: '#D8CFE8',
} as const;

export const accent = demoColors.action;

export const box: ViewStyle = {
  backgroundColor: '#FFF',
  borderColor: demoColors.line,
  borderWidth: 1,
  borderRadius: 6,
  padding: 18,
  gap: 12,
};

export const demoGrid: ViewStyle = { flexDirection: 'row', flexWrap: 'wrap', gap: 16 };
export const demoColumn: ViewStyle = { flexBasis: 300, flexGrow: 1, flexShrink: 1, minWidth: 0 };
