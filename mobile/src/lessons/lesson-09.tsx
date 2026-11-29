import { useState } from 'react';
import { Button, Image, Pressable, Text, TextInput, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { showAlert } from './alert';
import { box, demoColors, demoColumn, demoGrid } from './practice-style';
import type { Lesson } from './types';

type StorageDemoProps = {
  heading: string;
  storageKey: string;
  valueToSave: string;
  saveLabel: string;
  readLabel: string;
};

function StorageDemo({ heading, storageKey, valueToSave, saveLabel, readLabel }: StorageDemoProps) {
  const [data, setData] = useState('');
  const [status, setStatus] = useState('Save a value, then read it back.');
  const [busy, setBusy] = useState(false);

  const runStorageAction = async (action: () => Promise<void>, successMessage: string) => {
    setBusy(true);
    try {
      await action();
      setStatus(successMessage);
    } catch {
      setStatus('Storage operation failed. Try again.');
    } finally {
      setBusy(false);
    }
  };

  const save = () => runStorageAction(async () => {
    await AsyncStorage.setItem(storageKey, valueToSave);
  }, `Saved. Reopen the app and tap ${readLabel} to check persistence.`);

  const read = () => runStorageAction(async () => {
    const value = await AsyncStorage.getItem(storageKey);
    setData(value ?? '(nothing stored)');
  }, 'Read the demo key.');

  const remove = () => runStorageAction(async () => {
    await AsyncStorage.removeItem(storageKey);
    setData('');
  }, 'Removed the demo key.');

  return (
    <View style={[box, demoColumn]}>
      <Text className="text-lg font-semibold text-slate-900">{heading}</Text>
      <Text style={{ padding: 12, backgroundColor: demoColors.tint, color: demoColors.ink }}>Stored value: {data || '—'}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        <Button title={saveLabel} color={demoColors.action} disabled={busy} onPress={save} />
        <Button title={readLabel} color={demoColors.action} disabled={busy} onPress={read} />
        <Button title="Remove (removeItem)" color={demoColors.muted} disabled={busy} onPress={remove} />
      </View>
      <Text accessibilityLiveRegion="polite" style={{ color: demoColors.muted }}>{status}</Text>
    </View>
  );
}

function AsyncStorageExample() {
  return (
    <View style={demoGrid}>
      <StorageDemo heading="Save and retrieve a name" storageKey="lesson09:username" valueToSave="Rahul" saveLabel="Save Name" readLabel="Get Name" />
      <StorageDemo heading="Add and get a value" storageKey="tina-lab" valueToSave="GeeksforGeeks" saveLabel="Add" readLabel="Get" />
    </View>
  );
}

/* 9.2 Button + useState counter */
function ButtonExample() {
  const [count, setCount] = useState(0);
  const changeCount = () => setCount((current) => current + 1);

  return (
    <View style={demoGrid}>
      <View style={[box, demoColumn, { alignItems: 'flex-start' }]}>
        <Text className="font-semibold text-slate-900">Button with an alert</Text>
        <Button title="Click Me" accessibilityLabel="Click Me to show an alert" color={demoColors.action} onPress={() => showAlert('Button Pressed')} />
      </View>
      <View style={[box, demoColumn, { alignItems: 'flex-start' }]}>
        <Text className="font-semibold text-slate-900">Button with a counter</Text>
        <Text className="text-4xl font-bold text-slate-900" accessibilityLiveRegion="polite">{count}</Text>
        <Button title="Click Me" accessibilityLabel="Click Me to increment the counter" color={demoColors.action} onPress={changeCount} />
      </View>
    </View>
  );
}

/* 9.3 TextInput */
function TextInputExample() {
  const [name, setName] = useState('');
  return (
    <View style={demoGrid}>
      <View style={[box, demoColumn]}>
        <Text style={{ color: demoColors.ink, fontWeight: '600' }}>Name</Text>
        <TextInput
          accessibilityLabel="Name"
          value={name}
          onChangeText={setName}
          placeholder="Enter Name"
          placeholderTextColor={demoColors.muted}
          style={{ borderWidth: 1, borderColor: demoColors.muted, borderRadius: 6, padding: 10, fontSize: 18, color: demoColors.ink }}
        />
      </View>
      <View style={[box, demoColumn, { backgroundColor: demoColors.tint }]}>
        <Text style={{ color: demoColors.muted }}>Live preview</Text>
        <Text style={{ fontSize: 20, fontWeight: '600', color: demoColors.ink }}>Your name is: {name}</Text>
      </View>
    </View>
  );
}

/* 9.4 Pressable: wrap Text and Image */
function PressableExample() {
  return (
    <View style={demoGrid}>
      <Pressable accessibilityRole="button" onPress={() => showAlert('Text Pressable Example')} style={({ pressed }) => [box, demoColumn, { minHeight: 124, justifyContent: 'center', backgroundColor: pressed ? demoColors.tint : '#FFF' }]}>
        <Text style={{ fontSize: 20, fontWeight: '700', color: demoColors.action }}>Press Me</Text>
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel="Press the React logo" onPress={() => showAlert('Image Pressable Example')} style={({ pressed }) => [box, demoColumn, { alignItems: 'center', justifyContent: 'center', backgroundColor: pressed ? demoColors.tint : '#FFF' }]}>
        <Image
          source={require('@/assets/images/react-logo.png')}
          resizeMode="contain"
          style={{ height: 84, width: 84 }}
        />
      </Pressable>
    </View>
  );
}

export const lesson09: Lesson = {
  id: 9,
  title: 'AsyncStorage, Button, TextInput, Pressable',
  examples: [
    { id: 'async-storage', title: 'AsyncStorage', description: 'Save and get a name, then try the separate add/get example.', Component: AsyncStorageExample, article: 'react-native-asyncstorage-component' },
    { id: 'button', title: 'Button', description: 'Use the built-in Button to show an alert and increment a counter.', Component: ButtonExample, article: 'react-native-button-component' },
    { id: 'text-input', title: 'TextInput', description: 'Read what the user types and show it live.', Component: TextInputExample, article: 'react-native-text-input-component' },
    { id: 'pressable', title: 'Pressable', description: 'Make a Text and an Image respond to presses.', Component: PressableExample, article: 'react-native-pressable-component' },
  ],
};
