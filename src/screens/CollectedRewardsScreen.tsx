import React, { useCallback } from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Reward } from '../redux/types';
import RewardListItem from '../components/RewardListItem';
import { useAppSelector } from '../redux/hooks';

const CollectedRewardsScreen: React.FC = () => {
  const collectedRewards = useAppSelector(
    state => state.rewards.collectedRewards,
  );

  const renderItem = useCallback(
    ({ item }: { item: Reward }) => (
      <RewardListItem reward={item} isCollected={true} onCollect={() => {}} />
    ),
    [],
  );

  const keyExtractor = useCallback((item: Reward) => String(item.id), []);

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyTitle}>No Collected Rewards</Text>
      <Text style={styles.emptyText}>
        Start collecting rewards from the Available tab!
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.title}>My Rewards</Text>
        <Text style={styles.subtitle}>
          {collectedRewards.length}{' '}
          {collectedRewards.length === 1 ? 'reward' : 'rewards'} collected
        </Text>
      </View>
      <FlatList
        data={collectedRewards}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={
          collectedRewards.length === 0
            ? styles.emptyListContent
            : styles.listContent
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  listContent: {
    paddingVertical: 8,
  },
  emptyListContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});

export default CollectedRewardsScreen;
