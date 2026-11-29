import { useState } from 'react';
import { Alert, Button, Platform, Switch, Text, View } from 'react-native';

import { showAlert } from './alert';
import { box, demoColors } from './practice-style';
import type { Lesson } from './types';

function SwitchExample() {
  const [enabled, setEnabled] = useState(false);

  return (
    <View style={[box, { flexDirection: 'row', alignItems: 'center' }]}>
      <Text style={{ flex: 1, color: enabled ? demoColors.action : demoColors.muted, fontWeight: '600' }}>
        GeeksforGeeks
      </Text>
      <Switch
        accessibilityLabel="Change label color"
        value={enabled}
        onValueChange={setEnabled}
        trackColor={{ false: demoColors.line, true: demoColors.action }}
        thumbColor={enabled ? '#BEA8EC' : '#FFF'}
      />
    </View>
  );
}

function AlertExample() {
  const [status, setStatus] = useState('');

  function confirm() {
    const title = 'GeeksforGeeks';
    const message = 'How are you?';
    const onCancel = () => setStatus('Cancel pressed.');
    const onConfirm = () => setStatus('OK pressed.');

    if (Platform.OS === 'web') {
      if (window.confirm(`${title}\n${message}`)) onConfirm();
      else onCancel();
      return;
    }
    Alert.alert(title, message, [
      { text: 'Cancel', style: 'cancel', onPress: onCancel },
      { text: 'OK', onPress: onConfirm },
    ]);
  }

  return (
    <View style={box}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        <Button title="Show Alert" color={demoColors.muted} onPress={() => showAlert('GeeksforGeeks', 'Hello!')} />
        <Button title="Click Me" color={demoColors.action} onPress={confirm} />
      </View>
      {status !== '' && <Text accessibilityLiveRegion="polite" style={{ color: demoColors.ink }}>{status}</Text>}
    </View>
  );
}

function NamePromptExample() {
  const [name, setName] = useState('');

  function ask() {
    if (Platform.OS === 'ios') {
      Alert.prompt('Enter Name', 'Please enter your name.', setName, 'plain-text', name);
    } else if (Platform.OS === 'web') {
      const enteredName = window.prompt('Please enter your name.', name);
      if (enteredName !== null) setName(enteredName);
    } else {
      showAlert('This prompt is available on iOS and web.');
    }
  }

  return (
    <View style={[box, { alignItems: 'flex-start' }]}>
      <Button title="Enter Name" color={demoColors.action} onPress={ask} />
      {name.trim() !== '' && <Text style={{ color: demoColors.ink }}>Hello, {name.trim()}!</Text>}
    </View>
  );
}

export const lesson10: Lesson = {
  id: 10,
  title: 'Switch and Alert API',
  examples: [
    { id: 'switch', title: 'Switch', description: 'Toggle the switch to change its track, thumb, and label colors.', Component: SwitchExample, article: 'react-native-switch-api' },
    { id: 'alert-buttons', title: 'Alert.alert', description: 'Open a one-button alert, then try the Cancel and OK callbacks on a confirmation dialog.', Component: AlertExample, article: 'react-native-alert-api' },
    { id: 'alert-prompt', title: 'Alert.prompt', description: 'Enter a name using the native iOS prompt or the browser prompt on web.', Component: NamePromptExample, article: 'react-native-alert-api' },
  ],
};
