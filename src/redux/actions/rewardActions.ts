import { COLLECT_REWARD, Reward, RewardActionTypes } from '../types';

export const collectReward = (reward: Reward): RewardActionTypes => ({
  type: COLLECT_REWARD,
  payload: reward,
});
