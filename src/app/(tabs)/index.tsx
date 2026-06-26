import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { ListRow } from '@/components/ui/list-row';
import { Screen } from '@/components/ui/screen';
import { ScreenHeader } from '@/components/ui/screen-header';
import { LOG_CATEGORIES } from '@/constants/logging';
import { Brand } from '@/constants/theme';
import { useAuth } from '@/providers/auth-provider';

export default function HomeScreen() {
  const router = useRouter();
  const { session } = useAuth();
  const firstName = session?.user.user_metadata?.first_name as string | undefined;

  return (
    <Screen>
      <ScreenHeader
        title={firstName ? `Hi, ${firstName}` : 'Welcome'}
        subtitle="How are you feeling today?"
      />

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Log your day</Text>
        <Card style={styles.listCard}>
          {LOG_CATEGORIES.map((category, index) => (
            <View key={category.key}>
              {index > 0 ? <View style={styles.separator} /> : null}
              <ListRow
                icon={category.icon}
                label={category.label}
                tint={category.color}
                onPress={() => router.push(category.href)}
              />
            </View>
          ))}
        </Card>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Today</Text>
        <EmptyState
          icon="sparkles-outline"
          title="Nothing logged yet"
          body="Pick a category above to start tracking your day."
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { gap: 10 },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: Brand.textSecondary,
    marginLeft: 4,
  },
  listCard: { paddingVertical: 6 },
  separator: { height: 1, backgroundColor: Brand.border, marginLeft: 54 },
});
