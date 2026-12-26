declare module 'react-native' {
  import type { ReactNode } from 'react';

  export interface StyleProp<T = Record<string, unknown>> {}
  export type ViewStyle = Record<string, unknown>;
  export type TextStyle = Record<string, unknown>;

  export const StyleSheet: {
    create<T extends Record<string, Record<string, unknown>>>(styles: T): T;
  };

  export function SafeAreaView(props: { style?: unknown; children?: ReactNode }): JSX.Element;
  export function View(props: { style?: unknown; children?: ReactNode }): JSX.Element;
  export function Text(props: { style?: unknown; children?: ReactNode }): JSX.Element;
  export function TouchableOpacity(props: {
    style?: unknown;
    activeOpacity?: number;
    onPress?: () => void;
    children?: ReactNode;
  }): JSX.Element;
  export function FlatList<T>(props: {
    data: T[];
    keyExtractor: (item: T, index: number) => string;
    renderItem: (info: { item: T; index: number }) => JSX.Element;
  }): JSX.Element;
}
