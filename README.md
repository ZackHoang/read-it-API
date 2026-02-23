# read-it

A Reddit clone, the REST API

## Routes

- `/sign-in` (POST)
- `/auth`
  - `auth/local` (POST)
  - `auth/github` (POST)
  - `auth/google` (POST)
- `/profile` (GET, POST)
  - `/profile/followers` (GET, DELETE)
  - `/profile/following` (GET, POST, DELETE)
  - `/profile/bio` (POST, PUT)
  - `/profile/posts` (GET)
  - `/profile/comments` (GET)
  - `/profile/{id}` (GET, POST, PUT)
  - `/profile/{id}/posts` (GET)
  - `/profile/{id}/comments` (GET)
- `/posts` (GET)
  - `/posts/{content}` (GET)
  - `/posts/{post_id}` (GET)
  - `/posts/{post_id}/comment` (POST)
  - `/posts/{post_id}/upvote` (PUT)
  - `/posts/{post_id}/downvote` (PUT)
- `/groups` (GET)
  - `/groups/{group_id}` (GET, POST)
  - `/groups/{name}` (GET)
  - `/groups/members` (GET)
  - `/groups/moderators` (GET)
  - `/groups/{id}/moderators/{member_id}` (POST, PUT)
  