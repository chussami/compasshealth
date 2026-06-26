import { EmptyState } from '@/components/ui/empty-state';
import { Screen } from '@/components/ui/screen';
import { ScreenHeader } from '@/components/ui/screen-header';

export default function CommunityScreen() {
  return (
    <Screen>
      <ScreenHeader title="Community" subtitle="Connect with others like you" />
      <EmptyState
        icon="people-outline"
        title="Community is coming soon"
        body="We're building a space to share and learn with people managing similar conditions."
      />
    </Screen>
  );
}
