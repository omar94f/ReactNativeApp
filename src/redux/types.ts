export interface RewardImage {
  id?: number;
  image: string;
  thumbnail?: string;
}

export interface Reward {
  id: string;
  name: string;
  needed_points: number;
  images: RewardImage[];
}

export interface RewardState {
  collectedRewards: Reward[];
}

export const COLLECT_REWARD = 'COLLECT_REWARD';

export interface CollectRewardAction {
  type: typeof COLLECT_REWARD;
  payload: Reward;
}

export type RewardActionTypes = CollectRewardAction;
