import DateTimePicker, { type DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Modal, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { Brand } from '@/constants/theme';

type Props = {
  label: string;
  value?: Date;
  onChange: (date: Date) => void;
  onBlur?: () => void;
  error?: string;
  maximumDate?: Date;
  placeholder?: string;
};

function formatDate(date: Date) {
  return date.toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' });
}

/** Date picker field. iOS shows a spinner in a sheet; Android uses the native dialog. */
export function DateField({
  label,
  value,
  onChange,
  onBlur,
  error,
  maximumDate,
  placeholder = 'Select date',
}: Props) {
  const [show, setShow] = useState(false);
  const [temp, setTemp] = useState<Date | undefined>(value);
  const isIOS = Platform.OS === 'ios';
  const fallback = maximumDate ?? new Date(2000, 0, 1);

  function open() {
    setTemp(value ?? fallback);
    setShow(true);
  }

  function onAndroidChange(event: DateTimePickerEvent, date?: Date) {
    setShow(false);
    onBlur?.();
    if (event.type === 'set' && date) onChange(date);
  }

  function confirmIOS() {
    setShow(false);
    onBlur?.();
    if (temp) onChange(temp);
  }

  function cancelIOS() {
    setShow(false);
    onBlur?.();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <Pressable style={[styles.field, error ? styles.fieldError : null]} onPress={open}>
        <Text style={[styles.value, !value && styles.placeholder]}>
          {value ? formatDate(value) : placeholder}
        </Text>
        <Ionicons name="calendar-outline" size={20} color={Brand.textSecondary} />
      </Pressable>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      {isIOS ? (
        <Modal visible={show} transparent animationType="slide" onRequestClose={cancelIOS}>
          <Pressable style={styles.backdrop} onPress={cancelIOS} />
          <View style={styles.sheet}>
            <View style={styles.sheetBar}>
              <Pressable onPress={cancelIOS} hitSlop={8}>
                <Text style={styles.sheetCancel}>Cancel</Text>
              </Pressable>
              <Pressable onPress={confirmIOS} hitSlop={8}>
                <Text style={styles.sheetDone}>Done</Text>
              </Pressable>
            </View>
            <DateTimePicker
              value={temp ?? fallback}
              mode="date"
              display="spinner"
              maximumDate={maximumDate}
              onChange={(_event, date) => date && setTemp(date)}
            />
          </View>
        </Modal>
      ) : show ? (
        <DateTimePicker
          value={value ?? fallback}
          mode="date"
          display="default"
          maximumDate={maximumDate}
          onChange={onAndroidChange}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 8 },
  label: { fontSize: 14, fontWeight: '600', color: Brand.textPrimary },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Brand.inputFill,
    borderRadius: Brand.radius.input,
    borderWidth: 1.5,
    borderColor: 'transparent',
    paddingHorizontal: 16,
    minHeight: 56,
  },
  fieldError: { borderColor: Brand.danger, backgroundColor: '#FEF3F2' },
  value: { fontSize: 16, color: Brand.textPrimary },
  placeholder: { color: Brand.placeholder },
  error: { fontSize: 13, color: Brand.danger, marginLeft: 4 },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.3)' },
  sheet: { backgroundColor: Brand.card, paddingBottom: 24 },
  sheetBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Brand.border,
  },
  sheetCancel: { color: Brand.textSecondary, fontSize: 16 },
  sheetDone: { color: Brand.primary, fontSize: 16, fontWeight: '700' },
});
