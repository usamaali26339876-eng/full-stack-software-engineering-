export type CommunityType = 'public' | 'private' | 'restricted';

export interface Community {
  id: string;
  name: string;
  description: string;
  type: CommunityType | string;
  createdAt: string;
}

export interface CreateCommunityDto {
  name: string;
  description: string;
  type: CommunityType | string;
}
