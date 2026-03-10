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
  - `/profile/posts` (GET, POST)
  - `/profile/comments` (GET)
  - `/profile/{id}` (GET)
  - `/profile/{id}/posts` (GET)
  - `/profile/{id}/comments` (GET)
- `/posts` (GET)
  - `/posts/{content}` (GET)
  - `/posts/{post_id}` (GET, PUT)
  - `/posts/{post_id}/comments` (POST)
  - `/posts/{post_id}/comments/{comment_id}/upvote` (PUT)
  - `/posts/{post_id}/comments/{comment_id}/downvote` (PUT)
  - `/posts/{post_id}/upvote` (PUT)
  - `/posts/{post_id}/downvote` (PUT)
- `/groups` (POST, DELETE)
  - `/groups/new` (POST)
  - `/groups/{group_id}/post` (POST)
  - `/groups/{group_id}` (GET)
  - `/groups/moderators` (GET)
  - `/groups/{id}/moderators/{member_id}` (POST, PUT)
  