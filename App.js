import React, { useState, useCallback, useRef, useEffect } from "react";
import { SafeAreaView, StyleSheet, Text, View, FlatList, InteractionManager } from "react-native";

// Generate large dataset
const generateItems = (count) =>
  Array.from({ length: count }, (_, i) => ({
    id: String(i),
    title: `Item ${i + 1}`,
    description: `This is the description for item ${i + 1}`,
  }));

const ITEM_HEIGHT = 80;
const LARGE_DATASET_SIZE = 10000;

export default function App() {
  const [items, setItems] = useState([]);
  const [isReady, setIsReady] = useState(false);
  const flatListRef = useRef(null);

  useEffect(() => {
    // Defer heavy initialization until after animations complete
    InteractionManager.runAfterInteractions(() => {
      setItems(generateItems(LARGE_DATASET_SIZE));
      setIsReady(true);
    });
  }, []);

  const renderItem = useCallback(({ item }) => (
    <View style={styles.item}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.description}>{item.description}</Text>
    </View>
  ), []);

  const getItemLayout = useCallback((data, index) => ({
    length: ITEM_HEIGHT,
    offset: ITEM_HEIGHT * index,
    index,
  }), []);

  const keyExtractor = useCallback((item) => item.id, []);

  if (!isReady) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loading}>
          <Text>Preparing large dataset...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>RN Senior Task: Performance</Text>
        <Text style={styles.subtitle}>{items.length.toLocaleString()} items</Text>
      </View>
      <FlatList
        ref={flatListRef}
        data={items}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        getItemLayout={getItemLayout}
        initialNumToRender={15}
        maxToRenderPerBatch={20}
        updateCellsBatchingPeriod={50}
        windowSize={21}
        removeClippedSubviews={true}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  loading: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: { padding: 16, backgroundColor: "#f8f9fa", borderBottomWidth: 1, borderBottomColor: "#dee2e6" },
  headerText: { fontSize: 18, fontWeight: "600" },
  subtitle: { fontSize: 14, color: "#6c757d", marginTop: 4 },
  item: { height: ITEM_HEIGHT, padding: 16, justifyContent: "center" },
  title: { fontSize: 16, fontWeight: "500", marginBottom: 4 },
  description: { fontSize: 14, color: "#6c757d" },
  separator: { height: 1, backgroundColor: "#e0e0e0" },
});
