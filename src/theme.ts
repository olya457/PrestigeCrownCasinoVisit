import {Platform} from 'react-native';

export const colors = {
  bg: '#05060a',
  panel: '#171821',
  panelSoft: '#1e202b',
  panelDeep: '#11100d',
  line: '#2b2d3a',
  gold: '#e3bd4d',
  goldDark: '#9f7a21',
  goldSoft: '#f0cd5b',
  text: '#f5f0e8',
  muted: '#a9a2ad',
  dim: '#6f6877',
  danger: '#d85f5f',
  blue: '#5e9be8',
  orange: '#d88a37',
  green: '#70c86b',
  black: '#000000',
};

export const fonts = {
  display: Platform.select({ios: 'Georgia', android: 'serif', default: 'serif'}),
};

export const shadow = {
  shadowColor: '#000',
  shadowOpacity: 0.28,
  shadowRadius: 16,
  shadowOffset: {width: 0, height: 8},
  elevation: 12,
};
