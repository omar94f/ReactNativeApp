import { Reward } from '../redux/types';

const BASE_URL = 'https://staging.helloagain.at/api/v1/clients/5189/bounties/';

export interface RewardsApiResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Reward[];
}

export const fetchRewards = async (
  page: number = 1,
  limit: number = 20,
): Promise<RewardsApiResponse> => {
  try {
    const response = await fetch(`${BASE_URL}?limit=${limit}&page=${page}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    const normalizedResults: Reward[] = data.results
      .map((apiReward: any) => ({
        id: apiReward.id,
        name: apiReward.name,
        needed_points: apiReward.needed_points,
        images: apiReward.pictures || [],
      }))
      .filter((reward: Reward) => reward.images.length > 0);

    return {
      count: data.count,
      next: data.next,
      previous: data.previous,
      results: normalizedResults,
    };
  } catch (error) {
    console.error('Error fetching rewards:', error);
    throw error;
  }
};
