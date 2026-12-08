import { useRef, useState, type ComponentRef } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import React from 'react';

import { NightSky } from '@/constants/theme';
import { VALID_INVITE_CODE } from '@/data/current-user';

type InviteCodeInputProps = {
  onAccepted: () => void;
};

const TEMPLATE = VALID_INVITE_CODE.split('');
const EDITABLE_INDICES = TEMPLATE.reduce<number[]>((acc, ch, i) => {
  if (ch !== '-') acc.push(i);
  return acc;
}, []);

export function InviteCodeInput({ onAccepted }: InviteCodeInputProps) {
  const [values, setValues] = useState<string[]>(() => EDITABLE_INDICES.map(() => ''));
  const [error, setError] = useState(false);
  const inputRefs = useRef<(ComponentRef<typeof TextInput> | null)[]>([]);

  const submit = (candidate: string[]) => {
    const code = TEMPLATE.map((ch, i) =>
      ch === '-' ? '-' : candidate[EDITABLE_INDICES.indexOf(i)] ?? ''
    ).join('');
    if (code.toUpperCase() === VALID_INVITE_CODE) {
      setError(false);
      onAccepted();
    } else {
      setError(true);
    }
  };

  const handleChange = (slot: number, text: string) => {
    const char = text.slice(-1).toUpperCase();
    const next = [...values];
    next[slot] = char;
    setValues(next);
    setError(false);

    if (char && slot < EDITABLE_INDICES.length - 1) {
      inputRefs.current[slot + 1]?.focus();
    }
    if (char && next.every((v) => v !== '')) {
      submit(next);
    }
  };

  const handleKeyPress = (slot: number, key: string) => {
    if (key === 'Backspace' && !values[slot] && slot > 0) {
      inputRefs.current[slot - 1]?.focus();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Invite code</Text>
      <View style={styles.cellRow}>
        {TEMPLATE.map((ch, i) => {
          if (ch === '-') {
            return (
              <Text key={`sep-${i}`} style={styles.separator}>
                –
              </Text>
            );
          }
          const slot = EDITABLE_INDICES.indexOf(i);
          return (
            <TextInput
              key={`cell-${i}`}
              ref={(el) => {
                inputRefs.current[slot] = el;
              }}
              value={values[slot]}
              onChangeText={(text) => handleChange(slot, text)}
              onKeyPress={({ nativeEvent }) => handleKeyPress(slot, nativeEvent.key)}
              autoCapitalize="characters"
              autoCorrect={false}
              maxLength={1}
              style={[styles.cell, error && styles.cellError, values[slot] && styles.cellFilled]}
            />
          );
        })}
      </View>
      {error && <Text style={styles.errorText}>That code doesn&apos;t match anyone in the club.</Text>}
      <Pressable style={styles.button} onPress={() => submit(values)}>
        <Text style={styles.buttonText}>Join the club</Text>
      </Pressable>
      <Text style={styles.hint}>Try {VALID_INVITE_CODE} — Sam vouched for you.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
  },
  label: {
    color: NightSky.textSecondary,
    fontSize: 13,
    textTransform: 'uppercase',
    letterSpacing: 1,
    textAlign: 'center',
  },
  cellRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  cell: {
    width: 44,
    height: 54,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: NightSky.edgeDim,
    backgroundColor: NightSky.backgroundCard,
    color: NightSky.text,
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
  },
  cellFilled: {
    borderColor: NightSky.accent,
  },
  cellError: {
    borderColor: '#E0556B',
  },
  separator: {
    color: NightSky.textSecondary,
    fontSize: 22,
    fontWeight: '700',
  },
  errorText: {
    color: '#E0556B',
    fontSize: 13,
    textAlign: 'center',
  },
  button: {
    backgroundColor: NightSky.accent,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: NightSky.background,
    fontWeight: '700',
    fontSize: 16,
  },
  hint: {
    color: NightSky.textSecondary,
    fontSize: 12,
    textAlign: 'center',
  },
});
