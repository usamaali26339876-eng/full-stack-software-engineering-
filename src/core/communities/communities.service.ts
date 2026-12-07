import { Injectable, NotFoundException } from '@nestjs/common';
import { Community, CreateCommunityDto } from './community.types';

@Injectable()
export class CommunitiesService {
  private readonly communities: Community[] = [
    {
      id: '1',
      name: 'Web Developers',
      description: 'Full-stack web development discussions, tips, and projects.',
      type: 'public',
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      name: 'Backend & APIs',
      description: 'REST APIs, databases, and server architecture.',
      type: 'public',
      createdAt: new Date().toISOString(),
    },
  ];

  private nextId = 3;

  findAll(search?: string): Community[] {
    if (!search || !search.trim()) {
      return this.communities;
    }

    const query = search.trim().toLowerCase();
    return this.communities.filter((community) =>
      community.name.toLowerCase().includes(query),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find((item) => item.id === id);
    if (!community) {
      throw new NotFoundException(`Community with id "${id}" not found`);
    }
    return community;
  }

  create(dto: CreateCommunityDto): Community {
    const newCommunity: Community = {
      id: String(this.nextId++),
      name: dto.name,
      description: dto.description,
      type: dto.type,
      createdAt: new Date().toISOString(),
    };

    this.communities.push(newCommunity);
    return newCommunity;
  }
}
