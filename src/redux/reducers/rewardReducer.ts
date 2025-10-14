import { Reducer } from 'redux';
import { COLLECT_REWARD, RewardState, RewardActionTypes } from '../types';

const initialState: RewardState = {
  collectedRewards: [],
};

const rewardReducer: Reducer<RewardState, RewardActionTypes> = (
  state = initialState,
  action,
): RewardState => {
  switch (action.type) {
    case COLLECT_REWARD:
      const exists = state.collectedRewards.some(
        reward => String(reward.id) === String(action.payload.id),
      );
      if (exists) {
        return state;
      }
      return {
        ...state,
        collectedRewards: [...state.collectedRewards, action.payload],
      };
    default:
      return state;
  }
};

export default rewardReducer;
