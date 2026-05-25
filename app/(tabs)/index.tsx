import { Redirect } from 'expo-router';

// This file is superseded by app/(tabs)/(explore)/index.tsx
export default function OldIndex() {
  return <Redirect href="/(tabs)/(explore)" />;
}
