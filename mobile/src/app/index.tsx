import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ExternalLink } from '@/components/external-link';
import { lessons } from '@/lessons';
import { demoColors } from '@/lessons/practice-style';

export default function PracticeScreen() {
  const [lessonId, setLessonId] = useState(lessons[0].id);
  const [exampleId, setExampleId] = useState<string | null>(null);
  const lesson = lessons.find((item) => item.id === lessonId) ?? lessons[0];
  const example = lesson.examples.find((item) => item.id === exampleId);

  if (example) {
    const Demo = example.Component;
    const content = (
      <View style={[styles.exercise, example.ownsScroll && styles.flex]}>
        <Text accessibilityRole="header" style={styles.exerciseTitle}>{example.title}</Text>
        <Text style={styles.description}>{example.description}</Text>
        {example.article && (
          <ExternalLink
            style={styles.source}
            href={`https://www.geeksforgeeks.org/react-native/${example.article}/`}>
            Read the tutorial ↗
          </ExternalLink>
        )}
        <View style={[styles.demo, example.ownsScroll && styles.flex]}>
          <Demo />
        </View>
      </View>
    );

    return (
      <SafeAreaView style={styles.screen}>
        <View style={styles.toolbar}>
          <Pressable accessibilityRole="button" onPress={() => setExampleId(null)} style={({ pressed }) => [styles.back, pressed && styles.rowPressed]}>
            <Text style={styles.backLabel}>‹ Back to lesson {lesson.id}</Text>
          </Pressable>
          <Text style={styles.toolbarTitle} numberOfLines={1}>{lesson.title}</Text>
        </View>
        {example.ownsScroll ? content : <ScrollView style={styles.scroll}>{content}</ScrollView>}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView style={styles.scroll}>
        <View style={styles.page}>
          <Text accessibilityRole="header" style={styles.title}>React Native Practice</Text>
          <View style={styles.lessons}>
            {lessons.map((item) => {
              const selected = lesson.id === item.id;
              return (
                <Pressable
                  key={item.id}
                  accessibilityRole="button"
                  accessibilityLabel={`Lesson ${item.id}, ${item.title}`}
                  accessibilityState={{ selected }}
                  onPress={() => setLessonId(item.id)}
                  style={[styles.lesson, selected && styles.selected]}>
                  <Text style={[styles.lessonLabel, selected && styles.selectedLabel]}>Lesson {item.id}</Text>
                </Pressable>
              );
            })}
          </View>
          <Text accessibilityRole="header" style={styles.section}>{lesson.title}</Text>
          {lesson.examples.map((item) => (
            <Pressable
              key={item.id}
              accessibilityRole="button"
              onPress={() => setExampleId(item.id)}
              style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}>
              <Text style={styles.rowTitle}>{item.title}</Text>
              <Text style={styles.arrow} accessible={false}>›</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, minWidth: 0, backgroundColor: demoColors.canvas },
  scroll: { flex: 1, minWidth: 0 },
  page: { alignSelf: 'stretch', minWidth: 0, padding: 20 },
  flex: { flex: 1, minHeight: 0, minWidth: 0 },
  title: { color: demoColors.ink, fontSize: 29, fontWeight: '700', marginBottom: 12 },
  description: { color: demoColors.muted, fontSize: 16, lineHeight: 24 },
  lessons: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8, marginBottom: 26 },
  lesson: { minHeight: 44, paddingHorizontal: 8, justifyContent: 'center', borderBottomWidth: 2, borderBottomColor: 'transparent' },
  lessonLabel: { color: demoColors.muted, fontSize: 16, fontWeight: '600' },
  selected: { borderBottomColor: demoColors.ink },
  selectedLabel: { color: demoColors.ink },
  section: { color: demoColors.ink, fontSize: 20, fontWeight: '600', marginBottom: 12 },
  row: { minHeight: 54, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, marginBottom: 8, borderRadius: 8, backgroundColor: '#FFF' },
  rowPressed: { backgroundColor: demoColors.tint },
  rowTitle: { flex: 1, minWidth: 0, color: demoColors.ink, fontSize: 16, paddingVertical: 10 },
  arrow: { color: demoColors.action, fontSize: 22 },
  toolbar: { flexDirection: 'row', alignItems: 'center', gap: 12, borderBottomWidth: 1, borderBottomColor: demoColors.line, paddingHorizontal: 20, paddingVertical: 8 },
  back: { minHeight: 44, justifyContent: 'center', borderRadius: 6, paddingHorizontal: 8 },
  backLabel: { color: demoColors.action, fontSize: 15, fontWeight: '600' },
  toolbarTitle: { flex: 1, minWidth: 0, color: demoColors.muted, fontSize: 14 },
  exercise: { minWidth: 0, padding: 20 },
  exerciseTitle: { color: demoColors.ink, fontSize: 32, fontWeight: '700', marginBottom: 6 },
  source: { alignSelf: 'flex-start', color: demoColors.action, textDecorationLine: 'underline', marginTop: 8 },
  demo: { marginTop: 22, minWidth: 0 },
});
