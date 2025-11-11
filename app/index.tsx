import { Redirect } from 'expo-router';
import React from 'react';

export default function Index() {
  // Redirect to tabs (home page)
  return <Redirect href="/(tabs)" />;
}