import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {colors, shadow} from '../theme';
import type {TabKey} from '../types';
import {floatingBarGap} from '../utils/layout';

const tabs: Array<{key: TabKey; label: string; icon: string}> = [
  {key: 'visit', label: 'Visit', icon: '🏠'},
  {key: 'events', label: 'Events', icon: '📅'},
  {key: 'dining', label: 'Dining', icon: '🍴'},
  {key: 'services', label: 'Services', icon: '🔔'},
  {key: 'more', label: 'More', icon: '🧭'},
];

type TabBarProps = {
  active: TabKey;
  onChange: (tab: TabKey) => void;
};

export function TabBar({active, onChange}: TabBarProps): React.JSX.Element {
  return (
    <View style={[styles.wrap, {bottom: floatingBarGap}, shadow]}>
      {tabs.map(tab => {
        const selected = tab.key === active;
        return (
          <Pressable
            key={tab.key}
            onPress={() => onChange(tab.key)}
            style={({pressed}) => [styles.item, pressed && styles.pressed]}>
            <View style={[styles.iconWrap, selected && styles.activeIconWrap]}>
              <Text style={[styles.icon, selected && styles.activeIcon]}>{tab.icon}</Text>
            </View>
            <Text numberOfLines={1} adjustsFontSizeToFit style={[styles.label, selected && styles.activeLabel]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 16,
    right: 16,
    height: 72,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    backgroundColor: 'rgba(12,13,19,0.96)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
  },
  item: {
    flex: 1,
    height: 58,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
  iconWrap: {
    width: 34,
    height: 30,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeIconWrap: {
    backgroundColor: 'rgba(227,189,77,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(227,189,77,0.35)',
  },
  icon: {
    color: colors.dim,
    fontSize: 22,
    fontWeight: '900',
  },
  activeIcon: {
    color: colors.gold,
  },
  label: {
    color: colors.dim,
    fontSize: 10,
    fontWeight: '700',
    marginTop: 2,
  },
  activeLabel: {
    color: colors.gold,
  },
});
