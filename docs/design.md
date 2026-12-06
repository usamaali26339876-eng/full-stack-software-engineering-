# Design Document — Communities Module

## 1. User Stories

1. As a **Member**, I want to view a list of all communities so I can discover spaces that match my interests.
2. As a **Member**, I want to search communities by name using a query parameter so I can quickly find a specific group.
3. As a **Member**, I want to view details of a single community by ID so I can read its description and type before joining.
4. As a **Member**, I want to create a new community with a name, description, and type so I can start a discussion space.
5. As a **Moderator / Admin**, I want to manage community details and enforce guidelines so the space stays safe and relevant.
6. As a **Moderator / Admin**, I want to manage memberships and posts within a community so conversations remain constructive.

## 2. Roles

* **Member**: Standard authenticated user who can browse/search communities, view community details, create communities, join groups, and publish/comment on posts.
* **Admin / Moderator**: Elevated role responsible for community moderation, updating community metadata or membership status, and removing inappropriate posts or comments.

## 3. Entities

* **User**: `id`, `name`, `email`, `role`, `createdAt`
* **Community**: `id`, `name`, `description`, `type`, `createdAt`
* **Membership**: `id`, `userId`, `communityId`, `role`, `joinedAt`
* **Post**: `id`, `communityId`, `authorId`, `title`, `content`, `createdAt`
* **Comment**: `id`, `postId`, `authorId`, `body`, `createdAt`

## 4. API

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/communities` | Returns all communities; supports optional `?search=` query matching community names |
| `GET` | `/api/communities/:id` | Returns a single community by `id`, or `404 Not Found` if missing |
| `POST` | `/api/communities` | Creates a new community in memory and returns the created record |
