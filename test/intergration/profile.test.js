const {
  describe,
  test,
  expect,
  afterAll,
  beforeAll,
} = require('@jest/globals');
const request = require('supertest');
const prisma = require('../../prisma/prisma');
const bcrypt = require('bcryptjs');
const app = require('../../app');
const sucessResponse = require('../../utils/sucess-response');
const failResponse = require('../../utils/fail-response');

let janeDoe;
let johnDoe;
const agent = request.agent(app);

beforeAll(async () => {
  janeDoe = await prisma.user.create({
    data: {
      username: 'JaneDoe',
      email: 'janedoe@mail.com',
      password: await bcrypt.hash('Abc12345!', 10),
      profile: {
        create: {
          photo: 'https://api.dicebear.com/9.x/thumbs/svg?seed=JaneDoe',
        },
      },
    },
  });
  johnDoe = await prisma.user.findUnique({
    where: {
      email: 'johndoe@mail.com',
    },
  });
});

describe('GET /profile', () => {
  test('get user\s profile', async () => {
    await agent
      .post('/auth/local')
      .send({ email: 'johndoe@mail.com', password: 'Abc12345!' });
    const response = await agent.get('/profile');
    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual(
      sucessResponse({
        bio: null,
        email: johnDoe.email,
        photo: 'https://api.dicebear.com/9.x/thumbs/svg?seed=JohnDoe',
        username: johnDoe.username,
      })
    );
  });
});

describe('PUT /profile/bio', () => {
  test('user\s bio must not be empty', async () => {
    const response = await agent.put('/profile/bio').send({
      bio: '',
    });
    expect(response.status).toBe(400);
    expect(response.body).toStrictEqual(
      failResponse({
        bio: 'Bio cannot be empty',
      })
    );
  });
  test('successfully add bio', async () => {
    const response = await agent.put('/profile/bio').send({
      bio: 'I wanna be the very best',
    });
    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual(sucessResponse(null));
    const bioResult = await agent.get('/profile');
    expect(bioResult.status).toBe(200);
    expect(bioResult.body.data.bio).toBe('I wanna be the very best');
  });
});

describe('POST /profile/followings', () => {
  test('user must provide the right ID', async () => {
    const response = await agent.post('/profile/followings').send({
      user_id: 'something',
    });
    expect(response.status).toBe(400);
    expect(response.body).toStrictEqual(
      failResponse({
        user_id: 'User ID is invalid',
      })
    );
  });
  test('successfully follow a user', async () => {
    const response = await agent.post('/profile/followings').send({
      user_id: janeDoe.id,
    });
    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual(sucessResponse(null));
  });
  test('cannot follow the same user twice', async () => {
    const response = await agent.post('/profile/followings').send({
      user_id: janeDoe.id,
    });
    expect(response.status).toBe(409);
    expect(response.body).toStrictEqual({
      status: 'error',
      message: 'You have already followed this user',
    });
  });
});

describe('GET /profile/followers', () => {
  test('user being followed can see a new follower', async () => {
    await agent.get('/log-out');
    await agent.post('/auth/local').send({
      email: 'janedoe@mail.com',
      password: 'Abc12345!',
    });
    const response = await agent.get('/profile/followers');
    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual(
      sucessResponse({
        followers: [
          {
            id: johnDoe.id,
            username: johnDoe.username,
          },
        ],
      })
    );
  });
});

describe('GET /profile/followings', () => {
  test('get the users that current user are following', async () => {
    await agent.get('/log-out');
    await agent.post('/auth/local').send({
      email: 'johndoe@mail.com',
      password: 'Abc12345!',
    });
    const response = await agent.get('/profile/followings');
    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual(
      sucessResponse({
        followings: [
          {
            id: janeDoe.id,
            username: janeDoe.username,
          },
        ],
      })
    );
  });
});

describe('DELETE /profile/followers', () => {
  test('user must provide the right ID', async () => {
    const response = await agent.post('/profile/followings').send({
      user_id: 'something',
    });
    expect(response.status).toBe(400);
    expect(response.body).toStrictEqual(
      failResponse({
        user_id: 'User ID is invalid',
      })
    );
  });
  test('user being followed can remove a follower', async () => {
    await agent.get('/log-out');
    await agent.post('/auth/local').send({
      email: 'janedoe@mail.com',
      password: 'Abc12345!',
    });
    const response = await agent.delete('/profile/followers').send({
      user_id: johnDoe.id,
    });
    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual(sucessResponse(null));
  });
  test('user being followed does not see the follower they removed', async () => {
    const response = await agent.get('/profile/followers');
    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual(
      sucessResponse({
        followers: [],
      })
    );
  });
  test('user cannot remove a follower that never followed them', async () => {});
});

describe('DELETE /profile/followings', () => {
  test('user must provide the right ID', async () => {
    const response = await agent.post('/profile/followings').send({
      user_id: 'something',
    });
    expect(response.status).toBe(400);
    expect(response.body).toStrictEqual(
      failResponse({
        user_id: 'User ID is invalid',
      })
    );
  });
  test('user can unfollow someone they followed previously', async () => {
    await agent.get('/log-out');
    await agent.post('/auth/local').send({
      email: 'johndoe@mail.com',
      password: 'Abc12345!',
    });
    await agent.post('/profile/followings').send({
      user_id: janeDoe.id,
    });
    const response = await agent.delete('/profile/followings').send({
      user_id: janeDoe.id,
    });
    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual(sucessResponse(null));
  });
  test('user\s following list does not include the user they unfollowed', async () => {
    const response = await agent.get('/profile/followings');
    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual(
      sucessResponse({
        followings: [],
      })
    );
  });
});

describe('POST /profile/posts', () => {
  test('post must not exceed 300 characters in title, 10000 characters in content and must matches a status', async () => {
    const response = await agent.post('/profile/posts').send({
      title:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse euismod sollicitudin urna quis tincidunt. Etiam nibh enim, imperdiet sit amet venenatis non, fermentum id enim. Sed cursus ex id ornare faucibus. Mauris neque felis, ullamcorper non pretium at, auctor ut justo. Integer massa nisl, consectetur eu consequat sit amet, euismod sit amet quam. Donec ac euismod leo. Donec posuere sapien ex, non pellentesque orci elementum sit amet. Etiam nibh lorem, sagittis ut consequat sed, scelerisque eget tortor. Ut porta risus sit amet eleifend interdum. Duis mi lacus, molestie in massa vel, facilisis porta ligula. Nam placerat id felis vel maximus',
      content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas sit amet tempus felis, eleifend scelerisque justo. Suspendisse convallis nisl ultricies massa tincidunt, hendrerit maximus odio ultricies. Mauris posuere neque non tellus ullamcorper, imperdiet consequat massa lacinia. Nam blandit, justo non facilisis tempor, diam sapien eleifend neque, nec lacinia justo odio in augue. Sed quis turpis sit amet neque facilisis luctus at et nibh. Vivamus ullamcorper, arcu vulputate tincidunt egestas, mauris erat ullamcorper massa, sed rutrum nisl eros sed magna. Vestibulum porta tellus mi, sit amet molestie turpis eleifend ut. Donec posuere eget ligula quis pellentesque. Donec vel luctus justo. Vestibulum at tortor metus. Aliquam imperdiet dui ut tempor dapibus. Phasellus porta feugiat ligula ac iaculis.Phasellus dolor justo, tempor at dolor eu, ultricies gravida purus. Integer luctus orci ac massa cursus, ac consequat orci commodo. In hac habitasse platea dictumst. Aliquam vestibulum ante lorem, pulvinar elementum leo fringilla ac. Proin at odio quis enim venenatis congue. Proin eu hendrerit sapien, eget vulputate neque. Sed sed lorem quis nibh maximus bibendum cursus vel nibh. Nam vel eleifend arcu. Donec vel risus suscipit, egestas odio eu, ullamcorper nisi. Curabitur purus velit, feugiat at erat a, rutrum luctus odio. Nunc vestibulum, massa ut molestie commodo, sem ipsum feugiat massa, sit amet ultricies lectus tortor ac metus.Vivamus quis augue in est viverra fermentum vitae at odio. Nullam euismod, urna et congue cursus, risus tortor faucibus quam, at iaculis sapien erat quis lectus. Integer congue egestas sapien vitae vulputate. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Integer a ante sem. Cras egestas magna nec ipsum condimentum cursus. Donec vitae lorem et eros rhoncus auctor. Pellentesque laoreet placerat massa nec lacinia. Integer elementum augue id massa venenatis, a hendrerit urna auctor.Sed nec luctus augue. Etiam vitae tempor lorem, sed congue ante. Vestibulum vitae feugiat mi. Etiam scelerisque dignissim viverra. Quisque et enim facilisis, convallis nisl sit amet, interdum ex. Nulla eget neque tortor. Sed hendrerit eget sem vel molestie. Ut pretium id orci non bibendum. Sed suscipit dapibus elit, at luctus risus.Curabitur dapibus, lacus sit amet lacinia vehicula, eros orci semper lectus, vel consectetur neque neque eu urna. Morbi commodo lectus quis nisi scelerisque, consectetur viverra massa iaculis. In non mauris vitae felis consequat tristique. Proin fermentum fermentum mi in venenatis. Morbi elementum dapibus justo. Proin eu tellus metus. Ut libero lectus, hendrerit vel tincidunt in, pretium non urna. Nullam vel molestie orci. Mauris ornare, mauris vitae feugiat tincidunt, nisi est porttitor ex, vel luctus lacus dolor in quam. Mauris sed mollis enim, et commodo arcu. Cras nulla nisi, congue ut finibus in, ultricies id turpis. Quisque rutrum vehicula odio, a lacinia lorem.Phasellus varius vestibulum leo, et mollis ante dignissim sit amet. Pellentesque imperdiet diam ante, quis hendrerit eros ultricies nec. Vestibulum nibh risus, euismod at rutrum eget, tincidunt sed justo. Nunc consequat aliquam cursus. Nullam felis massa, eleifend eget congue at, blandit vitae arcu. Fusce in risus dictum, porta leo vel, faucibus felis. Integer quis velit rutrum, vehicula diam sit amet, interdum enim. Mauris pellentesque massa sit amet ex laoreet facilisis. Sed eleifend accumsan mattis. Curabitur consequat magna at tellus tempor fermentum.In purus lorem, egestas et volutpat id, finibus gravida velit. Curabitur metus erat, vestibulum eget diam vitae, mattis dapibus neque. Aenean eu orci ante. Ut varius feugiat congue. Nam non mattis risus. Nunc semper erat quis lobortis tincidunt. Fusce interdum tincidunt augue eu egestas. Donec mollis, ipsum vitae blandit imperdiet, risus metus pellentesque felis, quis molestie eros mi non libero. Suspendisse vitae est diam. Donec vel nulla pharetra, sagittis mauris at, vulputate felis. Suspendisse pulvinar in quam ac hendrerit. Nulla eget magna sed arcu tincidunt vehicula.Aliquam vel bibendum velit, in lobortis turpis. Sed sem lorem, fermentum at eleifend a, elementum et diam. Quisque quis congue ex. Morbi faucibus dolor in enim tempor, et lobortis urna cursus. Sed placerat, sapien vitae dictum sagittis, lorem elit auctor lectus, vel pellentesque leo lorem id eros. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Praesent pretium malesuada pretium. Proin fringilla consectetur dui, non porttitor nibh dignissim convallis. Ut venenatis, ante in malesuada ornare, tortor neque venenatis arcu, vel vulputate orci ligula ut ligula. Sed vestibulum efficitur sodales.Morbi efficitur congue massa eu efficitur. Nunc id pellentesque turpis. Suspendisse luctus ante eget est molestie, et tincidunt justo efficitur. Quisque fringilla odio congue, pharetra ligula nec, laoreet nisi. Ut nec libero metus. Vestibulum tortor massa, gravida a odio sed, dictum tempor velit. Nam odio ante, facilisis sit amet eros eget, accumsan hendrerit eros. Nunc pretium, felis ut sagittis euismod, arcu ligula semper purus, quis hendrerit dui nibh quis enim. Quisque pretium eros a risus semper eleifend vel nec mauris. Vestibulum placerat, urna eget condimentum consectetur, nibh erat pulvinar lacus, at sodales risus mauris a mauris. Fusce congue ut lorem in bibendum. Fusce pulvinar metus in augue sollicitudin mattis. Duis iaculis lacinia fermentum. Nam ut purus ac ligula tempor mollis eget vitae quam.Morbi luctus sapien at vehicula luctus. Mauris interdum velit eget nisi laoreet, ullamcorper tristique elit blandit. Nunc nibh nulla, congue et cursus ac, ullamcorper at mauris. Phasellus at magna vitae nibh bibendum venenatis sit amet quis libero. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Duis nisl erat, laoreet ut luctus nec, finibus non neque. Nunc eu semper lacus, efficitur ultricies erat. Duis dui lectus, semper eget enim vel, aliquet finibus neque. Nam vitae volutpat nibh, et vestibulum ex. Etiam eget sem et elit accumsan ultrices et eget lacus. Morbi consequat tempor metus non consectetur.Mauris venenatis varius nibh, in ornare risus sollicitudin ultrices. Pellentesque convallis eros vel tellus iaculis, ut rutrum neque porttitor. Proin non diam ex. Nulla eget interdum augue. Sed vitae mollis mauris. Morbi non convallis massa. Praesent luctus bibendum lacus, vitae ornare ex porttitor et. Cras sed urna imperdiet, mollis lectus a, malesuada lorem.Phasellus in arcu vestibulum, ullamcorper enim non, dapibus odio. Donec faucibus suscipit risus et sagittis. Proin bibendum ipsum ac tortor placerat, eget vulputate justo scelerisque. Aenean sed laoreet sem. Nunc vestibulum, justo quis egestas condimentum, enim nulla pulvinar ante, quis vulputate ex magna sollicitudin risus. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eget suscipit ante. Pellentesque pellentesque libero orci, id aliquet massa blandit at.Phasellus congue neque risus, quis rutrum neque maximus eget. Morbi non cursus mauris. Morbi hendrerit, justo sit amet consectetur accumsan, lectus ligula condimentum orci, vel ullamcorper massa ligula sit amet mauris. Mauris a aliquet massa, sit amet tristique orci. Aliquam suscipit sed est ac ornare. Suspendisse fermentum convallis enim vitae venenatis. Sed tempus faucibus egestas. Donec id finibus neque. Vivamus congue, arcu non gravida elementum, augue velit malesuada nisl, a malesuada justo purus at sem. Integer neque erat, aliquet a arcu eget, lacinia rutrum erat. Integer maximus mi eget dolor gravida, quis aliquet ipsum eleifend. Quisque sodales suscipit nisi, vitae iaculis urna ultricies et.Fusce efficitur metus et mauris ultrices, sed sagittis nisi feugiat. Ut porta aliquet viverra. Nam imperdiet a ligula id finibus. Maecenas et tristique ex, et semper ligula. Praesent justo risus, lobortis eu efficitur quis, sollicitudin a ligula. Etiam convallis ligula velit, dapibus sollicitudin nisl faucibus id. Vivamus dui est, lobortis eu nibh non, rutrum laoreet odio. Mauris vulputate, eros non aliquet bibendum, odio mi bibendum felis, ut semper mi sapien vitae mauris. Ut ullamcorper felis nec sem eleifend, quis fringilla odio luctus. Proin faucibus, nulla non euismod scelerisque, elit nisi auctor sapien, nec pretium libero ligula eget turpis.Aenean cursus tristique enim, eget pellentesque sem mollis non. Nulla facilisi. Nullam blandit mauris ac mattis tristique. Curabitur sodales arcu non eros tristique volutpat. Etiam ornare eget tellus molestie tempor. Quisque facilisis augue in nisi efficitur semper. Duis rhoncus, purus sed venenatis consectetur, magna mi dignissim mi, et volutpat arcu ante eu ex.Quisque vulputate imperdiet mi ac vestibulum. Cras tincidunt placerat mi nec vulputate. Fusce luctus, neque sit amet aliquam vestibulum, est erat egestas ex, non volutpat neque eros id velit. Nunc id efficitur dui. Proin feugiat auctor mauris et tempus. Etiam scelerisque ultricies ipsum nec pharetra. In sagittis tristique lacus sed vulputate. Aliquam porttitor nisi id laoreet ornare. Suspendisse a aliquam turpis, eu lacinia ex. Cras sed mattis erat, nec maximus ex. Fusce eget vulputate libero, eu vehicula nisi. Fusce dictum odio lacus, sed aliquet metus fermentum vel. Integer vulputate vehicula risus, vel auctor mi imperdiet id. Morbi a purus ut sem dignissim laoreet tincidunt a dolor. In aliquet, dolor eu consequat pharetra, tellus massa iaculis ligula, eu commodo nisl nulla id eros. Duis interdum porta semper.Donec vitae est felis. Aenean faucibus, mi ut placerat vestibulum, neque sem porttitor turpis, in gravida ex lacus ac diam. Aliquam consequat felis velit, eu faucibus elit vulputate sed. Nullam turpis eros, elementum id pretium et, gravida in diam. Sed id molestie quam. Sed condimentum magna eget massa efficitur hendrerit. Sed tincidunt vulputate porttitor. In hac habitasse platea dictumst. Maecenas congue odio cursus, ultricies ligula ac, malesuada diam. Maecenas justo velit, ullamcorper nec pellentesque id, egestas elementum nibh. Etiam ullamcorper egestas libero, vitae cursus ligula fermentum in. Aenean enim tellus, ultricies vitae sodales quis, dignissim vel dolor.Duis tincidunt luctus erat, vitae egestas odio aliquet non. Sed ac molestie nibh. Nam lacinia dapibus sagittis. Nunc enim arcu, elementum nec tempus malesuada, pretium sed mauris. Donec fringilla, mi vel aliquam dignissim, augue lorem tempus augue, eget malesuada diam turpis ut risus. Vivamus sit amet purus id mi placerat imperdiet. Fusce tempor est sit amet erat imperdiet suscipit. Donec at tristique tellus. Cras hendrerit, turpis mattis feugiat mollis, mi massa rhoncus mi, id scelerisque metus nulla ac enim. Vestibulum augue arcu, interdum dictum pellentesque ut, faucibus non lorem. Pellentesque sed libero leo. Nullam vel dolor augue. Donec sed sem non neque pretium sagittis vel a nibh. Fusce pretium elementum ligula id aliquam. Donec pharetra maximus ligula, sit amet dapibus orci porta vitae. Praesent magna enim, posuere vel eros quis, cursus interdum lacus.Aliquam eget augue in nisi pellentesque viverra. Aliquam consectetur vehicula erat, eu posuere augue imperdiet eleifend. Phasellus fermentum a urna vel porta. Quisque est lacus, tempus et metus ac, molestie faucibus tellus. Nunc faucibus odio neque, in pulvinar nibh aliquet in. Nullam ligula elit, tincidunt id cursus eget, feugiat ut tortor. Nulla faucibus massa eget dictum malesuada. Vivamus at ultrices orci. Pellentesque non dolor justo. Pellentesque pulvinar blandit urna, at interdum dui sagittis a. In mattis sapien volutpat odio rhoncus, sed luctus massa consequat. Vivamus sit amet sem ut nisl commodo molestie in eget tortor. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Sed in facilisis leo.Mauris eget condimentum quam. Suspendisse in est mi. Proin vestibulum rutrum est. Duis lorem metus, tempor ac lectus luctus, finibus pulvinar diam. Nullam at est quis lectus aliquet blandit. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Integer fermentum urna id massa ultricies, non sodales arcu dignissim. Interdum et malesuada fames ac ante ipsum primis in faucibus. In consequat, lacus sit amet mollis placerat, eros elit tristique risus, ut elementum ligula arcu sit amet arcu. Nulla pellentesque nunc vel fringilla ultrices. Donec sollicitudin dapibus ante at molestie. Maecenas cursus dapibus lectus, sodales suscipit sapien maximus ac. Nunc aliquet tristique leo, in hendrerit lectus accumsan at. Maecenas semper sapien sit amet mi iaculis, in pretium orci fermentum. Integer molestie purus non leo porta, vel feugiat nulla finibus.Suspendisse elementum erat ac purus molestie mollis. Suspendisse ut enim eleifend diam efficitur malesuada et vestibulum leo. Mauris sagittis dolor risus, eu tincidunt nisi varius vitae. Pellentesque metus lorem, interdum eget urna mattis, dapibus vestibulum odio. Nam scelerisque ultrices ultricies. Duis non rhoncus nisi. Etiam a dui sit amet enim tincidunt faucibus sit amet in purus. Vestibulum iaculis pulvinar magna, quis eleifend augue posuere eget.Duis ornare malesuada elit sollicitudin rutrum. Nunc nec vehicula velit. Aenean venenatis, mauris non tincidunt tempor, arcu dolor maximus tellus, vel varius enim arcu nec leo. Donec lobortis metus at nulla tempus ultrices. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Morbi venenatis dolor nec erat accumsan, vel euismod nulla ornare. Donec ultrices ipsum et felis eleifend molestie. Nullam et egestas arcu. Nullam sagittis, sapien eu bibendum iaculis, est eros consequat sem, a placerat nisl nibh et justo. Maecenas fringilla mi quis purus blandit mollis. Etiam mi velit, lacinia sed gravida ac, rhoncus eu tortor. Etiam egestas orci libero, non pulvinar tellus dapibus id.Vivamus non tincidunt orci. Curabitur porta tortor at sapien gravida, in varius erat congue. Suspendisse vitae turpis urna. Sed malesuada venenatis varius. Phasellus blandit.`,
      status: 'something',
    });
    expect(response.status).toBe(400);
    expect(response.body).toStrictEqual(
      failResponse({
        title: 'Title cannot exceed 300 characters',
        content: 'Content cannot exceed 10000 characters',
        status: 'Status must either be DRAFT or POSTED',
      })
    );
  });
  test('sucessfully creates a post', async () => {
    const postResponse = await agent.post('/profile/posts').send({
      title: 'Hello World!',
      status: 'DRAFT',
    });
    expect(postResponse.status).toBe(200);
    expect(postResponse.body).toStrictEqual(sucessResponse(null));
    const getResponse = await agent.get('/profile/posts');
    expect(getResponse.status).toBe(200);
    expect(getResponse.body).toStrictEqual(
      sucessResponse({
        posts: [
          {
            id: getResponse.body.data.posts[0].id,
            title: 'Hello World!',
            content: null,
            groupId: null,
            status: 'DRAFT',
            votes: 0,
          },
        ],
      })
    );
  });
});

afterAll(async () => {
  await prisma.$disconnect();
});
