import { EmptyState } from '@/components/ui/empty-state';
import { Screen } from '@/components/ui/screen';

export default function LogMedicationScreen() {
  return (
    <Screen edges={['bottom']}>
      <EmptyState
        icon="construct-outline"
        title="Coming soon"
        body="The medication log will live here."
      />
    </Screen>
  );
}
