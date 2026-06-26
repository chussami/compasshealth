import { Stack } from 'expo-router';

// Logging flows are presented as a modal group from the root stack.
// Each flow (symptoms, medication, food, sleep, stress) is a screen here.
export default function LogLayout() {
  return <Stack screenOptions={{ headerShown: true }} />;
}
