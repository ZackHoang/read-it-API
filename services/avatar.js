const { createAvatar } = require('@dicebear/core');
const thumbs = require('@dicebear/thumbs');

function genereateAvatarURI(seed) {
  const avatar = createAvatar(thumbs, {
    seed: seed,
  });
  return avatar.toDataUri();
}

module.exports = genereateAvatarURI;
