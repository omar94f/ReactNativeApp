import React, { useCallback } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Reward } from '../redux/types';

interface RewardListItemProps {
  reward: Reward;
  isCollected: boolean;
  onCollect: (reward: Reward) => void;
}

const { width } = Dimensions.get('window');
const CARD_PADDING = 16;
const CARD_WIDTH = width - CARD_PADDING * 2;

const RewardListItem: React.FC<RewardListItemProps> = ({
  reward,
  isCollected,
  onCollect,
}) => {
  const handleCollect = useCallback(() => {
    onCollect(reward);
  }, [reward, onCollect]);

  const imageUri = reward.images[0].image || reward.images[0].thumbnail;

  return (
    <View style={[styles.card, isCollected && styles.cardCollected]}>
      <Image
        source={{ uri: imageUri }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={2}>
          {reward.name}
        </Text>
        <View style={styles.pointsContainer}>
          <Text style={styles.pointsLabel}>Points needed:</Text>
          <Text style={styles.points}>{reward.needed_points}</Text>
        </View>
        {!isCollected && (
          <TouchableOpacity
            style={styles.collectButton}
            onPress={handleCollect}
            activeOpacity={0.7}
          >
            <Text style={styles.collectButtonText}>Collect</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginHorizontal: CARD_PADDING,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  cardCollected: {
    opacity: 0.5,
  },
  image: {
    width: CARD_WIDTH,
    height: 200,
    backgroundColor: '#f0f0f0',
  },
  content: {
    padding: 16,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  pointsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  pointsLabel: {
    fontSize: 14,
    color: '#666',
    marginRight: 6,
  },
  points: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FF6B35',
  },
  collectButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  collectButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  collectedBadge: {
    backgroundColor: '#E8F5E9',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  collectedBadgeText: {
    color: '#4CAF50',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default React.memo(RewardListItem);
