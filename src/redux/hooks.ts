import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from './store';
import type { Dispatch } from 'redux';
import type { RewardActionTypes } from './types';

export const useAppDispatch = () => useDispatch<Dispatch<RewardActionTypes>>();
export const useAppSelector = useSelector.withTypes<RootState>();
