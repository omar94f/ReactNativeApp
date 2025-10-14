import {
  legacy_createStore as createStore,
  combineReducers,
  applyMiddleware,
} from 'redux';
import { thunk } from 'redux-thunk';
import rewardReducer from './reducers/rewardReducer';

const rootReducer = combineReducers({
  rewards: rewardReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

// @ts-expect-error - Redux thunk middleware typing issue with strict mode
const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;
