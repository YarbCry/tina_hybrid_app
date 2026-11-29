import { router } from 'expo-router';
import { Button, FlatList, ScrollView, Text, View } from 'react-native';

import { showAlert } from './alert';
import { box, demoColors, demoColumn, demoGrid } from './practice-style';
import { TopicRow } from './topic-row';
import type { Lesson } from './types';

const topics = ['Data Structures', 'STL', 'C++', 'Java', 'Python', 'ReactJS', 'Angular', 'NodeJS'];
const basicItems = ['Item 1', 'Item 2', 'Item 3'];

function ImportingComponentsExample() {
  return (
    <View style={[box, { alignItems: 'flex-start' }]}>
      <Text style={{ color: demoColors.ink, fontSize: 22, fontWeight: '700' }}>GeeksforGeeks</Text>
      <Button title="Press Me" color={demoColors.ink} onPress={() => showAlert('Welcome to GeeksforGeeks!')} />
    </View>
  );
}

const orderItems = Array.from({ length: 15 }, (_, i) => ({ id: i + 1, name: `Item ${i + 1}`, price: (i + 1) * 10 }));

function ScrollItemsExample() {
  return (
    <ScrollView
      nestedScrollEnabled
      style={{ height: 420 }}
      contentContainerStyle={{ backgroundColor: '#FFF', borderWidth: 1, borderColor: demoColors.line, borderRadius: 6 }}>
      {orderItems.map((it) => (
        <View
          key={it.id}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            padding: 14,
            borderBottomWidth: it.id === orderItems.length ? 0 : 1,
            borderBottomColor: demoColors.line,
          }}>
          <View style={{ flex: 1, gap: 3 }}>
            <Text style={{ color: demoColors.ink, fontSize: 17, fontWeight: '600' }}>{it.name}</Text>
            <Text style={{ color: demoColors.muted }}>${it.price}</Text>
          </View>
          <Button title="Order" color={demoColors.action} onPress={() => showAlert(`Ordered ${it.name}`)} />
        </View>
      ))}
    </ScrollView>
  );
}

function ListViewMigrationExample() {
  return (
    <View style={demoGrid}>
      <View style={[box, demoColumn]}>
        <Text className="font-semibold text-slate-900">Three-item list</Text>
        <FlatList
          data={basicItems}
          keyExtractor={(item) => item}
          scrollEnabled={false}
          renderItem={({ item }) => <Text className="p-2 text-base text-slate-900">{item}</Text>}
        />
      </View>
      <View style={[box, demoColumn]}>
        <Text className="font-semibold text-slate-900">Topic list with custom rows</Text>
        <FlatList
          data={topics}
          keyExtractor={(topic) => topic}
          scrollEnabled={false}
          renderItem={({ item }) => <TopicRow title={item} />}
        />
      </View>
    </View>
  );
}

function TabsExample() {
  return (
    <View style={{ alignSelf: 'flex-start' }}>
      <Button title="Open bottom tabs" color={demoColors.action} onPress={() => router.push('/tabs-demo')} />
    </View>
  );
}

function DrawerExample() {
  return (
    <View style={{ alignSelf: 'flex-start' }}>
      <Button title="Open drawer demo" color={demoColors.action} onPress={() => router.push('/drawer-demo')} />
    </View>
  );
}

export const lesson07: Lesson = {
  id: 7,
  title: 'React Native components',
  examples: [
    { id: 'component-imports', title: 'Importing a Component', description: 'See View and Text render a label, then press the Button to open an alert.', Component: ImportingComponentsExample, article: 'how-to-import-components-in-react-native' },
    { id: 'flatlist', title: 'ListView', description: 'Try the tutorial’s two lists, rendered with FlatList.', Component: ListViewMigrationExample, article: 'react-native-listview-component' },
    { id: 'scroll-items', title: 'ScrollView', description: 'Scroll through fifteen products with prices and Order buttons.', Component: ScrollItemsExample, article: 'react-native-scrollview-component' },
    { id: 'tabs', title: 'Tab Navigation', description: 'Switch between Home, Notifications, and Settings with the bottom bar.', Component: TabsExample, article: 'react-native-tab-navigation-component' },
    { id: 'drawer', title: 'Drawer Navigation', description: 'Use the side menu to open Home, Notifications, or About.', Component: DrawerExample, article: 'react-native-drawer-navigation-component' },
  ],
};
