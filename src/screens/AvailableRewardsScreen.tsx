import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Text,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Reward } from '../redux/types';
import { collectReward } from '../redux/actions/rewardActions';
import { fetchRewards } from '../services/rewardsApi';
import RewardListItem from '../components/RewardListItem';
import { useAppDispatch, useAppSelector } from '../redux/hooks';

const AvailableRewardsScreen: React.FC = () => {
  const [rewards, setRewards] = useState<Reward[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);

  const dispatch = useAppDispatch();
  const collectedRewards = useAppSelector(
    state => state.rewards.collectedRewards,
  );

  const loadRewards = useCallback(
    async (pageNum: number, isRefreshing: boolean = false) => {
      if (loading || (!hasMore && !isRefreshing)) {
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const data = await fetchRewards(pageNum, 20);

        if (isRefreshing) {
          setRewards(data.results);
          setPage(1);
          setHasMore(data.next !== null);
        } else {
          setRewards(prev => [...prev, ...data.results]);
          setHasMore(data.next !== null);
        }
      } catch (err) {
        setError('Failed to load rewards. Please try again.');
        console.error('Error loading rewards:', err);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [loading, hasMore],
  );

  useEffect(() => {
    loadRewards(1, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    setHasMore(true);
    loadRewards(1, true);
  }, [loadRewards]);

  const handleLoadMore = useCallback(() => {
    if (!loading && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      loadRewards(nextPage);
    }
  }, [loading, hasMore, page, loadRewards]);

  const handleCollect = useCallback(
    (reward: Reward) => {
      dispatch(collectReward(reward));
    },
    [dispatch],
  );

  const isRewardCollected = useCallback(
    (rewardId: string) => {
      return collectedRewards.some(r => String(r.id) === String(rewardId));
    },
    [collectedRewards],
  );

  const renderItem = useCallback(
    ({ item }: { item: Reward }) => (
      <RewardListItem
        reward={item}
        isCollected={isRewardCollected(item.id)}
        onCollect={handleCollect}
      />
    ),
    [isRewardCollected, handleCollect],
  );

  const renderFooter = () => {
    if (!loading) {
      return null;
    }
    return (
      <View style={styles.footer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  };

  const renderEmpty = () => {
    if (loading && rewards.length === 0) {
      return null;
    }
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No rewards available</Text>
      </View>
    );
  };

  const keyExtractor = useCallback((item: Reward) => String(item.id), []);

  if (error && rewards.length === 0) {
    return (
      <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <Text style={styles.retryText} onPress={() => loadRewards(1, true)}>
            Tap to retry
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.title}>Available Rewards</Text>
      </View>
      <FlatList
        data={rewards}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        onRefresh={handleRefresh}
        refreshing={refreshing}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={renderEmpty}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        windowSize={10}
        initialNumToRender={10}
        contentContainerStyle={styles.listContent}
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
  listContent: {
    paddingVertical: 8,
  },
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#FF3B30',
    textAlign: 'center',
    marginBottom: 12,
  },
  retryText: {
    fontSize: 16,
    color: '#007AFF',
    textAlign: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    marginTop: 50,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});

export default AvailableRewardsScreen;
