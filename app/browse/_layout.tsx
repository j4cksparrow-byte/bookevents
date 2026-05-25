import { Stack } from 'expo-router';

// Layout for the now-obsolete browse folder — all content moved to (tabs)/(explore)/browse.tsx
export default function OldBrowseLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
