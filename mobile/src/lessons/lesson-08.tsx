import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Button,
  FlatList,
  Text,
  TouchableHighlight,
  View,
} from 'react-native';

import type { Lesson } from './types';
import { showAlert } from './alert';
import { box, demoColors, demoColumn, demoGrid } from './practice-style';
import { TopicRow } from './topic-row';

/* 8.1 ActivityIndicator: spinner for 3 seconds, then content (book p.116) */
function LoadingCard() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(t);
  }, []);

  return (
    <View style={{ minHeight: 88, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      {loading ? (
        <>
          <ActivityIndicator size="large" color={demoColors.action} />
          <Text className="text-slate-500">Loading for 3 seconds…</Text>
        </>
      ) : (
        <Text className="text-lg font-semibold text-slate-900">Content Loaded Successfully!</Text>
      )}
    </View>
  );
}

function ActivityIndicatorExample() {
  const [run, setRun] = useState(0);

  return (
    <View style={demoGrid}>
      <View style={[box, demoColumn]}>
        <Text className="font-semibold text-slate-900">Timed loading</Text>
        <LoadingCard key={run} />
        <View style={{ alignSelf: 'flex-start' }}>
          <Button title="Restart timer" color={demoColors.action} onPress={() => setRun((current) => current + 1)} />
        </View>
      </View>
      <View style={[box, demoColumn]}>
        <Text className="font-semibold text-slate-900">Always-running spinner</Text>
        <View style={{ minHeight: 88, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <ActivityIndicator size="large" color={demoColors.muted} />
          <Text className="text-base text-slate-700">Loading...</Text>
        </View>
      </View>
    </View>
  );
}

/* 8.3 Dumb components: UI only, data comes in through props */
function Greeting({ name }: { name: string }) {
  return (
    <View>
      <Text className="text-lg text-slate-900">Hello, {name}</Text>
    </View>
  );
}

function TopicBanner() {
  return (
    <View style={{ backgroundColor: demoColors.tint, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 6 }}>
      <Text style={{ fontWeight: '600', color: demoColors.ink }}>GeeksforGeeks</Text>
    </View>
  );
}

function DumbComponentExample() {
  return (
    <View style={demoGrid}>
      <View style={[box, demoColumn]}>
        <Text style={{ color: demoColors.muted }}>Greeting (props)</Text>
        <Greeting name="Rahul" />
      </View>
      <View style={[box, demoColumn]}>
        <Text style={{ color: demoColors.muted }}>Same component rendered three times</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          <TopicBanner />
          <TopicBanner />
          <TopicBanner />
        </View>
      </View>
    </View>
  );
}

/* 8.4 TouchableHighlight */
function TouchableHighlightExample() {
  return (
    <View style={{ ...box, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' }}>
      <TouchableHighlight
        accessibilityRole="button"
        onPress={() => showAlert('Button Pressed')}
        underlayColor={demoColors.tint}
        style={{ padding: 12, borderWidth: 1, borderColor: demoColors.line, borderRadius: 6 }}>
        <Text className="text-lg text-slate-900">Click Me</Text>
      </TouchableHighlight>
      <TouchableHighlight
        accessibilityRole="button"
        onPress={() => showAlert('Touchable Highlight pressed.')}
        activeOpacity={0.5}
        underlayColor={demoColors.ink}
        style={{
          padding: 12,
          borderRadius: 6,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: demoColors.action,
        }}>
        <Text style={{ color: '#fff', fontSize: 18 }}>Click Me!</Text>
      </TouchableHighlight>
    </View>
  );
}

/* 8.5 FlatList: simple array of strings */
const fruits = ['Apple', 'Banana', 'Mango', 'Orange'];

function FlatListFruitsExample() {
  return (
    <View style={box}>
      <FlatList
        data={fruits}
        scrollEnabled={false}
        renderItem={({ item, index }) => (
          <Text style={{ fontSize: 17, padding: 12, color: demoColors.ink, backgroundColor: index % 2 === 0 ? demoColors.tint : '#FFF' }}>
            {item}
          </Text>
        )}
        keyExtractor={(item) => item}
      />
    </View>
  );
}

/* 8.5 FlatList: rows with separator, header and empty component */
const topics = [
  'Data Structures', 'STL', 'C++', 'Java', 'Python', 'ReactJS', 'Angular', 'NodeJs',
  'PHP', 'MongoDb', 'MySql', 'Android', 'iOS', 'Hadoop', 'Ajax', 'Ruby', 'Rails', '.Net', 'Perl',
];

function FlatListTopicsExample() {
  const [data, setData] = useState(topics);
  return (
    <View style={{ flex: 1, gap: 12 }}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        <Button title="Show empty list" color="#475569" onPress={() => setData([])} />
        <Button title="Restore topics" color={demoColors.action} onPress={() => setData(topics)} />
      </View>
      <View style={{ ...box, flex: 1, minHeight: 0, padding: 0, overflow: 'hidden' }}>
        <FlatList
          data={data}
          keyExtractor={(item) => item}
          ListHeaderComponent={
            <Text style={{ padding: 16, fontWeight: '700', color: demoColors.ink, backgroundColor: demoColors.tint }}>FlatList in React Native</Text>
          }
          ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: demoColors.line }} />}
          ListEmptyComponent={<Text style={{ padding: 16, color: demoColors.muted }}>No data</Text>}
          renderItem={({ item }) => <TopicRow title={item} />}
        />
      </View>
    </View>
  );
}

export const lesson08: Lesson = {
  id: 8,
  title: 'ActivityIndicator, Dumb Components, TouchableHighlight, FlatList',
  examples: [
    { id: 'activity-indicator', title: 'ActivityIndicator', description: 'Try a three-second spinner and a spinner that keeps running.', Component: ActivityIndicatorExample, article: 'react-native-activityindicator-component' },
    { id: 'dumb-components', title: 'Dumb Components', description: 'Render a greeting from props and reuse the same banner three times.', Component: DumbComponentExample, article: 'dumb-components-in-react-native' },
    { id: 'touchable-highlight', title: 'TouchableHighlight', description: 'Press the basic or styled control to see its underlay and alert.', Component: TouchableHighlightExample, article: 'what-is-the-touchablehighlight-in-react-native' },
    { id: 'flatlist-basic', title: 'FlatList: fruit list', description: 'Render the article’s four fruits with renderItem.', Component: FlatListFruitsExample, article: 'react-native-flatlist-component' },
    { id: 'flatlist-rows', title: 'FlatList: topic rows', description: 'Scroll through the topic rows and try the empty state.', Component: FlatListTopicsExample, article: 'react-native-flatlist-component', ownsScroll: true },
  ],
};
