# React Native – Senior Level Interview Task (60–90 min)

## Core Task: Performance-Optimized Large List

Build a highly performant list that can handle thousands of items smoothly.

### Required Features
1. **Large Dataset**: Handle 10,000+ items efficiently
2. **Smooth Scrolling**: Maintain 60 FPS during scrolling
3. **Fast Initial Render**: Use InteractionManager for deferred loading
4. **Memory Efficiency**: Properly unmount off-screen items
5. **Optimized Rendering**: Minimize re-renders and layout calculations

### Technical Requirements
- Use `getItemLayout` to skip measurement (fixed height items)
- Implement `removeClippedSubviews={true}` for memory optimization
- Use `InteractionManager.runAfterInteractions` for heavy initialization
- Configure FlatList performance props:
  - `initialNumToRender`: 15-20 items
  - `maxToRenderPerBatch`: 20 items
  - `windowSize`: 21 (default but important to know)
  - `updateCellsBatchingPeriod`: 50ms
- Memoize all callbacks with `useCallback`
- Use proper `keyExtractor` function
- Keep items at fixed height for getItemLayout

### Performance Props Explained

#### getItemLayout
- Tells FlatList the exact size and position of each item
- Avoids expensive measurement calculations
- Enables instant scrolling to any index
- Required format: `{length, offset, index}`

#### removeClippedSubviews
- Removes off-screen views from native hierarchy
- Reduces memory usage dramatically with large lists
- Can have issues on Android < 11 with complex items

#### initialNumToRender
- Number of items rendered on initial mount
- Lower = faster initial render
- Higher = less blank content on first scroll

#### maxToRenderPerBatch
- Items rendered per scroll batch
- Balance between performance and blank areas

#### windowSize
- Number of screen heights to render (multiplier)
- Default is 21 (10 above, 10 below, 1 visible)

#### updateCellsBatchingPeriod
- Delay between batch renders in milliseconds
- Allows JS thread to process other events

### Follow-up Discussion Questions
Be prepared to discuss:
- How getItemLayout works and when to use it
- Memory management in large lists
- removeClippedSubviews trade-offs
- InteractionManager purpose and use cases
- JavaScript thread vs UI thread
- Re-render optimization strategies
- When to use FlatList vs SectionList vs VirtualizedList
- RecyclerListView vs FlatList comparison
- Profiling React Native performance
- Platform-specific performance considerations

## How to Run

This is an Expo project. Make sure you have Expo CLI installed:

```bash
npm install -g expo-cli
```

Then run:

```bash
expo start
```

Or use npx to run without global installation:

```bash
npx expo start
```

Scan the QR code with:
- **iOS**: Camera app
- **Android**: Expo Go app

**Performance Testing**: 
- Enable "Show Performance Monitor" in dev menu
- Scroll rapidly and observe FPS
- Should maintain close to 60 FPS

## Scoring Rubric (10 points total)

### Correctness (0–3 points)
- 3: Handles 10k+ items smoothly, maintains 60 FPS, proper initialization
- 2: Works with large dataset but some performance issues
- 1: Basic functionality but significant performance problems
- 0: Doesn't handle large datasets or major issues

### RN Fundamentals (0–3 points)
- 3: Expert use of getItemLayout, performance props, InteractionManager
- 2: Good understanding but could optimize further
- 1: Basic understanding, missing key optimizations
- 0: Fundamental performance concepts not applied

### Code Quality (0–2 points)
- 2: Clean, well-organized, proper memoization and optimization
- 1: Functional but could be cleaner or better structured
- 0: Poor organization or missing memoization

### Performance (0–2 points)
- 2: Excellent performance, smooth 60 FPS, fast initial load
- 1: Decent performance but could be improved
- 0: Poor performance or doesn't handle scale
