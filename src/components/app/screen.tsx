import { TankMenu } from './tank-menu';
import type { PropsWithChildren, ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Brand, Layout } from '@/constants/theme';

type ScreenProps = PropsWithChildren<{
  title: string;
  subtitle?: string;
  wide?: boolean;
  action?: ReactNode;
}>;

export function Screen({ title, subtitle, action, wide, children }: ScreenProps) {
  const { width, fontScale } = useWindowDimensions();
  const stack = width / fontScale < 310 || fontScale > 1.4;
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[styles.content, wide && { maxWidth: 1120 }]} showsVerticalScrollIndicator={false}>
        <View style={[styles.header, stack && { flexDirection: 'column', alignItems: 'flex-start' }]}>
          <View style={stack ? { width: '100%' } : styles.headerText}>
            {!stack && <Text style={styles.eyebrow}>BATTLEREEF</Text>}
            <Text accessibilityRole="header" style={[styles.title, stack && { fontSize: 21, lineHeight: 27 }]}>{stack && title === 'Overview' ? 'Home' : title}</Text>
            {subtitle ? <Text style={[styles.subtitle, stack && { fontSize: 13, lineHeight: 18 }]}>{subtitle}</Text> : null}
          </View>
          {action}
        </View>
        <TankMenu />
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Brand.background },
  content: {
    width: '100%',
    maxWidth: Layout.maxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 36,
    gap: 18,
  },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 16 },
  headerText: { flex: 1 },
  eyebrow: { color: Brand.cyan, fontSize: 11, fontWeight: '900', letterSpacing: 2.4 },
  title: { color: Brand.text, fontSize: 30, lineHeight: 36, fontWeight: '800', marginTop: 4 },
  subtitle: { color: Brand.textMuted, fontSize: 14, lineHeight: 20, marginTop: 4 },
});
