import { Redirect } from 'expo-router';

// Superseded by app/(tabs)/(explore)/browse.tsx
export default function OldBrowse() {
  return <Redirect href="/(tabs)/(explore)/browse" />;
}
