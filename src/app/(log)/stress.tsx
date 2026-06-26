import { EmptyState } from '@/components/ui/empty-state';
import { Screen } from '@/components/ui/screen';

export default function LogStressScreen() {
  return (
    <Screen edges={['bottom']}>
      <EmptyState
        icon="construct-outline"
        title="Coming soon"
        body="The stress log will live here."
      />
    </Screen>
  );
}
