import type { ReactNode } from 'react';
import type { KeyboardTypeOptions, StyleProp, TextStyle, ViewStyle } from 'react-native';
import type { ChoiceItem, OpenPicker, SheetData } from './models';

type Handler = () => void;
type Children = { children: ReactNode };
type TextDecoration = { style?: StyleProp<TextStyle> };
type ViewDecoration = { style?: StyleProp<ViewStyle> };
import React from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export const palette = {
  background: '#ebe8f8', purple: '#493d99', deep: '#372778', ink: '#1d1b2a', muted: '#666276',
  lilac: '#d5cfec', gold: '#f6ca40', white: '#ffffff', green: '#24c66c', line: '#ded8ed',
};
const p = palette;
export const layout = StyleSheet.create({
  stack: { gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  spread: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10 },
  centered: { alignItems: 'center' },
  grow: { flex: 1 },
  gap: { marginTop: 12 },
  section: { marginTop: 24 },
  centerText: { textAlign: 'center' },
});

const glyphs = {
  home: 'home-outline', book: 'book-open-outline', search: 'magnify', users: 'account-group-outline',
  user: 'account-outline', star: 'star-outline', brain: 'brain', globe: 'web', chat: 'chat-outline',
  lock: 'lock-outline', unlock: 'lock-open-variant-outline', check: 'check', back: 'arrow-left',
  arrow: 'arrow-right', right: 'chevron-right', down: 'chevron-down', trophy: 'trophy-outline',
  medal: 'medal-outline', flame: 'fire', bolt: 'lightning-bolt-outline', plug: 'power-plug-off-outline',
  target: 'bullseye-arrow', box: 'cube-outline', rocket: 'rocket-launch-outline', heart: 'heart-outline',
  heartFill: 'heart', bookmark: 'bookmark-outline', bookmarkFill: 'bookmark', folder: 'folder-outline',
  clock: 'history', bell: 'bell-outline', settings: 'cog-outline', logout: 'logout',
  upload: 'tray-arrow-up', download: 'tray-arrow-down', play: 'play', pause: 'pause', share: 'share-variant-outline',
} as const satisfies Record<string, React.ComponentProps<typeof MaterialCommunityIcons>['name']>;

export type Glyph = keyof typeof glyphs;

export function Icon({ name, size = 21, color = p.deep }: { name: Glyph; size?: number; color?: string }) {
  return <MaterialCommunityIcons name={glyphs[name]} size={size} color={color} accessibilityElementsHidden importantForAccessibility="no" />;
}

export function Copy({ children, style, muted, small, bold, color }: Children & TextDecoration & { muted?: boolean; small?: boolean; bold?: boolean; color?: string }) {
  return <Text style={[styles.copy, muted && styles.muted, small && styles.small, bold && styles.bold, color && { color }, style]}>{children}</Text>;
}

export function Heading({ children, level = 1, style }: Children & TextDecoration & { level?: 1 | 2 | 3 }) {
  return <Text accessibilityRole="header" style={[styles.heading, level === 2 && styles.heading2, level === 3 && styles.heading3, style]}>{children}</Text>;
}

export function Eyebrow({ children, style }: Children & TextDecoration) {
  return <Text style={[styles.eyebrow, style]}>{children}</Text>;
}

export function Brand({ size = 24, onPress }: { size?: number; onPress?: Handler }) {
  const label = <Text style={[styles.brand, { fontSize: size }]}>LogicaEdu</Text>;
  return onPress ? <Pressable accessibilityRole="button" onPress={onPress}>{label}</Pressable> : label;
}

export function Card({ children, onPress, style, label }: Children & ViewDecoration & { onPress?: Handler; label?: string }) {
  return onPress ? (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress}
      style={({ pressed }) => [styles.card, style, pressed && styles.pressed]}>{children}</Pressable>
  ) : <View style={[styles.card, style]}>{children}</View>;
}

export function Button({ title, onPress, tone = 'primary', icon, disabled, small, style, label }: ViewDecoration & {
  title: string; onPress: Handler; tone?: 'primary' | 'line' | 'plain'; icon?: Glyph; disabled?: boolean; small?: boolean; label?: string;
}) {
  const foreground = tone === 'primary' && !disabled ? p.white : p.deep;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label || title}
      accessibilityState={{ disabled: !!disabled }} disabled={disabled} onPress={onPress}
      style={({ pressed }) => [
        styles.button, tone === 'primary' && styles.primary, tone === 'plain' && styles.plain,
        disabled && styles.disabled, small && styles.smallButton, style, pressed && styles.pressed,
      ]}>
      {icon && <Icon name={icon} size={17} color={foreground} />}
      <Text style={[styles.buttonText, { color: foreground }]}>{title}</Text>
    </Pressable>
  );
}

export function Back({ children, onPress }: Children & { onPress: Handler }) {
  return <Pressable accessibilityRole="button" onPress={onPress} style={styles.back}>
    <Icon name="back" size={17} /><Copy small color={p.deep}>{children}</Copy>
  </Pressable>;
}

export function Badge({ children, icon, gold, onPress }: Children & { icon?: Glyph; gold?: boolean; onPress?: Handler }) {
  const contents = <>
    {icon && <Icon name={icon} size={17} />}
    <Copy color={p.deep} small={!gold} bold={gold}>{children}</Copy>
  </>;
  return onPress ? <Pressable accessibilityRole="button" onPress={onPress} style={[styles.badge, gold && styles.goldBadge]}>{contents}</Pressable> :
    <View style={[styles.badge, gold && styles.goldBadge]}>{contents}</View>;
}

export function Bubble({ name, gold, size = 44 }: { name: Glyph; gold?: boolean; size?: number }) {
  return <View style={[styles.bubble, { width: size, height: size, borderRadius: size / 2, backgroundColor: gold ? p.gold : p.background }]}>
    <Icon name={name} size={Math.round(size * 0.57)} />
  </View>;
}

export function Progress({ value }: { value: number }) {
  return <View accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: value }} style={styles.track}>
    <View style={[styles.progress, { width: `${value}%` }]} />
  </View>;
}

export function Choice({ children, selected, onPress, style, disabled }: Children & ViewDecoration & { selected: boolean; onPress: Handler; disabled?: boolean }) {
  return <Pressable accessibilityRole="radio" accessibilityState={{ checked: selected, disabled: !!disabled }}
    disabled={disabled} onPress={onPress} style={[styles.choice, style]}>
    <View style={[styles.radio, selected && styles.radioSelected]}>{selected && <View style={styles.radioDot} />}</View>
    <Copy style={layout.grow}>{children}</Copy>
  </Pressable>;
}

export function Field({ title, value, onChangeText, multiline, keyboardType, maxLength, placeholder }: {
  title: string; value: string; onChangeText: (value: string) => void; multiline?: boolean; keyboardType?: KeyboardTypeOptions; maxLength?: number; placeholder?: string;
}) {
  return <View style={styles.field}>
    <Copy small muted>{title}</Copy>
    <TextInput accessibilityLabel={title} value={value} onChangeText={onChangeText} multiline={multiline}
      keyboardType={keyboardType} maxLength={maxLength} placeholder={placeholder} placeholderTextColor={p.muted}
      autoCapitalize={keyboardType === 'url' ? 'none' : 'sentences'}
      style={[styles.input, multiline && styles.multiline]} />
  </View>;
}

export function Picker<T extends string | number>({ title, value, choices, openPicker, onChange, style }: ViewDecoration & {
  title: string; value: string; choices: readonly ChoiceItem<T>[]; openPicker: OpenPicker; onChange: (value: T) => void;
}) {
  return <Pressable accessibilityRole="button" accessibilityLabel={title + ': ' + value}
    style={[styles.picker, style]} onPress={() => openPicker(title, choices, onChange)}>
    <View style={layout.grow}><Copy muted small>{title}</Copy><Copy>{value}</Copy></View>
    <Icon name="down" size={17} />
  </Pressable>;
}

export function Sheet({ data, close }: { data: SheetData | null; close: Handler }) {
  return <Modal transparent visible={!!data} animationType="fade" onRequestClose={close}>
    <View style={styles.backdrop}>
      <Pressable style={StyleSheet.absoluteFill} onPress={close} accessible={false} />
      <View accessibilityViewIsModal style={[styles.card, styles.sheet]}>
        {data && <><Heading level={2}>{data.title}</Heading>{data.content}</>}
        <Button title="Fechar" tone="plain" onPress={close} />
      </View>
    </View>
  </Modal>;
}

const styles = StyleSheet.create({
  copy: { fontSize: 14, lineHeight: 20, color: p.ink },
  muted: { color: p.muted },
  small: { fontSize: 12, lineHeight: 17 },
  bold: { fontWeight: '700' },
  heading: { fontFamily: 'Playfair', fontSize: 29, color: p.ink, marginBottom: 4 },
  heading2: { fontSize: 23 },
  heading3: { fontSize: 18 },
  brand: { fontFamily: 'Playfair', color: p.deep, letterSpacing: -0.3 },
  eyebrow: { fontSize: 10, color: p.deep, textTransform: 'uppercase', fontWeight: '600' },
  card: { padding: 15, backgroundColor: p.white, borderRadius: 18, elevation: 2, shadowColor: p.deep, shadowOpacity: 0.08, shadowRadius: 7, shadowOffset: { height: 3, width: 0 } },
  pressed: { opacity: 0.75 },
  button: { minHeight: 51, paddingHorizontal: 15, paddingVertical: 10, borderRadius: 99, borderWidth: 1, borderColor: p.purple, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8 },
  primary: { backgroundColor: p.purple },
  plain: { borderColor: 'transparent' },
  disabled: { backgroundColor: p.line, borderColor: p.line, opacity: 0.65 },
  smallButton: { minHeight: 34, paddingVertical: 5, paddingHorizontal: 10 },
  buttonText: { fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.8, textAlign: 'center', flexShrink: 1 },
  back: { alignSelf: 'flex-start', minHeight: 33, flexDirection: 'row', alignItems: 'center', gap: 8 },
  badge: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 5, borderRadius: 99, borderWidth: 1, borderColor: p.purple, backgroundColor: p.white, paddingHorizontal: 12, paddingVertical: 5 },
  goldBadge: { backgroundColor: p.gold, borderColor: p.gold },
  bubble: { alignItems: 'center', justifyContent: 'center' },
  track: { flex: 1, minHeight: 7, borderRadius: 10, overflow: 'hidden', backgroundColor: p.lilac },
  progress: { height: 7, borderRadius: 10, backgroundColor: p.purple },
  choice: { flexDirection: 'row', alignItems: 'center', gap: 13, paddingVertical: 9, minHeight: 42 },
  radio: { height: 17, width: 17, borderRadius: 9, borderWidth: 1.3, borderColor: p.muted, alignItems: 'center', justifyContent: 'center' },
  radioSelected: { borderColor: p.purple },
  radioDot: { height: 9, width: 9, borderRadius: 5, backgroundColor: p.purple },
  field: { backgroundColor: p.white, borderColor: p.line, borderWidth: 1, borderRadius: 12, paddingHorizontal: 13, paddingVertical: 8 },
  input: { color: p.ink, fontSize: 14, paddingVertical: 4, minHeight: 31 },
  multiline: { minHeight: 74, textAlignVertical: 'top' },
  picker: { backgroundColor: p.white, borderColor: p.line, borderWidth: 1, borderRadius: 12, padding: 10, flexDirection: 'row', alignItems: 'center', gap: 7 },
  backdrop: { flex: 1, backgroundColor: '#22194370', justifyContent: 'center', paddingHorizontal: 20 },
  sheet: { gap: 12, maxWidth: 450, width: '100%', alignSelf: 'center', padding: 21 },
});
