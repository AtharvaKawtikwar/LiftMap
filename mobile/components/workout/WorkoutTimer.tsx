import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { palette, radius, typefaces } from '@/src/theme';

type WorkoutTimerProps = {
  startedAt: string;
};

export function WorkoutTimer({ startedAt }: WorkoutTimerProps) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const tick = () => setElapsed(Math.max(0, Date.now() - new Date(startedAt).getTime()));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [startedAt]);

  const totalSeconds = Math.floor(elapsed / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return (
    <View style={styles.timer}>
      <Text style={styles.label}>Live</Text>
      <Text style={styles.value}>
        {minutes}:{seconds.toString().padStart(2, '0')}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  timer: {
    alignItems: 'center',
    backgroundColor: palette.surfaceWarm,
    borderColor: '#3b2618',
    borderRadius: radius.md,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  label: {
    color: palette.orange,
    fontFamily: typefaces.body,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  value: {
    color: palette.text,
    fontFamily: typefaces.display,
    fontSize: 18,
    fontWeight: '900',
  },
});
