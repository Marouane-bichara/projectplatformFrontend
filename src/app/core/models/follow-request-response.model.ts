import { FollowUserSummaryDTO } from './follow-user-summary.model';

export type FollowRequestStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED';

export interface FollowRequestResponseDTO {
  id: number;
  follower: FollowUserSummaryDTO;
  following: FollowUserSummaryDTO;
  status: FollowRequestStatus;
  createdAt: string;
  respondedAt: string | null;
}
