import { EmptyState } from '@/components/ui/empty-state';
import { Screen } from '@/components/ui/screen';
import { ScreenHeader } from '@/components/ui/screen-header';

export default function InsightsScreen() {
  return (
    <Screen>
      <ScreenHeader title="Insights" subtitle="Patterns from what you log" />
      <EmptyState
        icon="bar-chart-outline"
        title="No insights yet"
        body="Once you start logging symptoms, food, sleep and more, your trends will show up here."
      />
    </Screen>
  );
}
