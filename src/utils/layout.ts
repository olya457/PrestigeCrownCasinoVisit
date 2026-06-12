import {Platform, StatusBar} from 'react-native';

export const androidScreenPadding = Platform.OS === 'android' ? 30 : 0;
export const floatingBarGap = Platform.OS === 'android' ? 30 : 20;
export const floatingActionHeight = 50;
export const statusInset = Platform.OS === 'android' ? StatusBar.currentHeight ?? 0 : 0;
export const topInset = Platform.OS === 'android' ? statusInset + 30 : 0;
export const tabBarHeight = 72;
export const horizontalPadding = 20;
