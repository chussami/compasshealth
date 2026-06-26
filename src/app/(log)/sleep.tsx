import { EmptyState } from '@/components/ui/empty-state';
import { Screen } from '@/components/ui/screen';

export default function LogSleepScreen() {
  return (
    <Screen edges={['bottom']}>
      <EmptyState
        icon="construct-outline"
        title="Coming soon"
        body="The sleep log will live here."
      />
    </Screen>
  );
}
