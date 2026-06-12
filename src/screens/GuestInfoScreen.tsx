import React, {useState} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {Card} from '../components/Card';
import {Screen} from '../components/Screen';
import {TopBar} from '../components/TopBar';
import {Body, Display} from '../components/Typography';
import {guestInfo} from '../data/content';
import type {ScreenProps} from '../navigation/types';
import {colors} from '../theme';

export function GuestInfoScreen({goBack}: ScreenProps): React.JSX.Element {
  const [open, setOpen] = useState(0);

  return (
    <Screen>
      <TopBar title="" onBack={goBack} />
      <View style={styles.content}>
        <Display>Guest Information</Display>
        <Body>Essential information for your Crown visit.</Body>
        {guestInfo.map((item, index) => {
          const expanded = open === index;
          return (
            <Card key={item.title} style={styles.card}>
              <Pressable onPress={() => setOpen(expanded ? -1 : index)} style={styles.row}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.chevron}>{expanded ? '⌄' : '›'}</Text>
              </Pressable>
              {expanded ? <Body style={styles.body}>{item.body}</Body> : null}
            </Card>
          );
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: 24,
    gap: 10,
  },
  card: {
    padding: 0,
  },
  row: {
    minHeight: 56,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  title: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '900',
  },
  chevron: {
    color: colors.gold,
    fontSize: 18,
  },
  body: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
});
