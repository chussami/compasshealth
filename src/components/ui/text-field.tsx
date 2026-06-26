import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { Brand } from '@/constants/theme';

type Props = TextInputProps & {
  label: string;
  /** Renders a show/hide eye toggle and masks input by default. */
  password?: boolean;
  /** Renders an info (i) button next to the label, e.g. for requirements. */
  onInfoPress?: () => void;
  infoActive?: boolean;
};

export function TextField({ label, password, onInfoPress, infoActive, ...rest }: Props) {
  const [hidden, setHidden] = useState(true);

  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>{label}</Text>
        {onInfoPress ? (
          <Pressable onPress={onInfoPress} hitSlop={8} accessibilityLabel={`${label} requirements`}>
            <Ionicons
              name={infoActive ? 'information-circle' : 'information-circle-outline'}
              size={18}
              color={infoActive ? Brand.primary : Brand.textSecondary}
            />
          </Pressable>
        ) : null}
      </View>

      <View style={styles.field}>
        <TextInput
          style={styles.input}
          placeholderTextColor={Brand.placeholder}
          secureTextEntry={password ? hidden : false}
          {...rest}
        />
        {password ? (
          <Pressable
            onPress={() => setHidden((h) => !h)}
            hitSlop={8}
            accessibilityLabel={hidden ? 'Show password' : 'Hide password'}>
            <Ionicons
              name={hidden ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color={Brand.textSecondary}
            />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 8 },
  labelRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  label: { fontSize: 14, fontWeight: '600', color: Brand.textPrimary },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Brand.inputFill,
    borderRadius: Brand.radius.input,
    paddingHorizontal: 16,
    minHeight: 56,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: Brand.textPrimary,
    paddingVertical: 16,
  },
});
