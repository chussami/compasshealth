import { LinearGradient } from 'expo-linear-gradient';
import { Alert, StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/ui/card';
import { ListRow } from '@/components/ui/list-row';
import { Screen } from '@/components/ui/screen';
import { ScreenHeader } from '@/components/ui/screen-header';
import { Brand } from '@/constants/theme';
import { supabase } from '@/lib/supabase/client';
import { useAuth } from '@/providers/auth-provider';

export default function AccountScreen() {
  const { session } = useAuth();
  const email = session?.user.email ?? '';
  const firstName = session?.user.user_metadata?.first_name as string | undefined;
  const initial = (firstName?.[0] ?? email?.[0] ?? '?').toUpperCase();

  const comingSoon = () => Alert.alert('Coming soon', 'This setting is not available yet.');

  return (
    <Screen>
      <ScreenHeader title="Account" />

      <Card style={styles.profile}>
        <LinearGradient
          colors={Brand.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.avatar}>
          <Text style={styles.avatarText}>{initial}</Text>
        </LinearGradient>
        <View style={styles.profileText}>
          <Text style={styles.name}>{firstName ?? 'Your account'}</Text>
          <Text style={styles.email}>{email}</Text>
        </View>
      </Card>

      <Card style={styles.listCard}>
        <ListRow icon="notifications-outline" label="Notifications" onPress={comingSoon} />
        <View style={styles.separator} />
        <ListRow icon="lock-closed-outline" label="Privacy" onPress={comingSoon} />
        <View style={styles.separator} />
        <ListRow icon="help-circle-outline" label="Help & support" onPress={comingSoon} />
      </Card>

      <Card style={styles.listCard}>
        <ListRow
          icon="log-out-outline"
          label="Sign out"
          destructive
          showChevron={false}
          onPress={() => supabase.auth.signOut()}
        />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  profile: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  avatar: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 22, fontWeight: '700' },
  profileText: { flex: 1, gap: 2 },
  name: { fontSize: 18, fontWeight: '700', color: Brand.textPrimary },
  email: { fontSize: 14, color: Brand.textSecondary },
  listCard: { paddingVertical: 6 },
  separator: { height: 1, backgroundColor: Brand.border, marginLeft: 54 },
});
