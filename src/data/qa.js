// Q&A bank for the chat bot. First entry whose keyword hits the message wins.
// {city} in answers is replaced with the girl's own city.
// `quick: true` entries show as tap-to-send chips above the chat input.

export const qaBank = [
  {
    keywords: ['第一次认识', '很高兴见到', '很高兴认识', '认识你', 'nice to meet', 'first time'],
    quick: true,
    q: { en: 'Nice to meet you 😊', zh: '第一次认识，很高兴见到你😊' },
    a: {
      en: 'Hi~ so happy to meet you too! Let’s get to know each other~',
      zh: 'Hi～我也很高兴认识你！我们可以多多了解对方～',
    },
  },
  {
    keywords: ['住在哪', '住哪', '哪个城市', 'where do you live', 'which city', 'where are you'],
    quick: true,
    q: { en: 'Where do you live?', zh: '你住在哪里？' },
    a: {
      en: 'I live in {city} now — the weather here is lovely. Where do you live?',
      zh: '我现在住在 {city}，这里天气很好，你住在哪里呀？',
    },
  },
  {
    keywords: ['喜欢吃', '爱吃', '吃什么', '美食', 'what do you like to eat', 'favorite food', 'food do you'],
    quick: true,
    q: { en: 'What food do you like?', zh: '你平时喜欢吃什么？' },
    a: {
      en: 'I love hot pot, BBQ and Japanese food. What about you? I’d love to take you to my favorite restaurant sometime.',
      zh: '我比较喜欢火锅，烧烤和日料。你喜欢吃什么呀，有机会带你去我喜欢的餐厅。',
    },
  },
  {
    keywords: ['会说中文', '说中文', '中文吗', '会中文', 'speak chinese', 'chinese'],
    quick: false,
    q: { en: 'Do you speak Chinese?', zh: '你会说中文吗？' },
    a: { en: 'Yes, I speak Chinese.', zh: '我会说中文的。' },
  },
  {
    keywords: ['什么样的男生', '喜欢的男生', '男生', '男人', 'kind of guy', 'type of guy', 'type of man'],
    quick: true,
    q: { en: 'What kind of guys do you like?', zh: '你喜欢什么样的男生？' },
    a: {
      en: 'I like guys who are mature, responsible and caring. A little sense of humor would be even better 😊',
      zh: '我喜欢成熟一点、有责任感、会照顾人的男生。如果还有一点幽默感，那就更好了😊',
    },
  },
  {
    keywords: ['喜欢做什么', '平时喜欢', '爱好', '兴趣', 'hobbies', 'hobby', 'like to do', 'free time'],
    quick: true,
    q: { en: 'What do you like to do in your free time?', zh: '你平时喜欢做什么？' },
    a: {
      en: 'I love traveling, coffee and yoga. I also enjoy trying new restaurants and taking photos.',
      zh: '我喜欢旅行、喝咖啡、做瑜伽吧。也很喜欢尝试新的餐厅，去探店拍照。',
    },
  },
  {
    keywords: ['工作忙', '忙吗', '工作', 'busy', 'work'],
    quick: false,
    q: { en: 'Are you busy with work?', zh: '你平时工作忙吗？' },
    a: {
      en: 'Quite busy, but I enjoy feeling productive. I always plan time to relax, so my weekends are saved for myself and my friends.',
      zh: '是会比较忙，不过我很享受这种充实的感觉。我也会规划留给自己放松的时间，所以周末都会留时间给自己和朋友。',
    },
  },
  {
    keywords: ['做饭', '做菜', '下厨', 'cook', 'cooking'],
    quick: false,
    q: { en: 'Do you cook?', zh: '平时会做饭吗？' },
    a: {
      en: 'I do! At home I cook the Chinese dishes I love — I especially love Sichuan food.',
      zh: '会做饭在家里可以做喜欢的中餐，我就特别喜欢吃川菜。',
    },
  },
  {
    keywords: ['人追', '追你', '追求', '很多人', 'chasing you', 'admirers', 'popular'],
    quick: false,
    q: { en: 'I bet a lot of guys are chasing you.', zh: '我猜你平时一定很多人追。' },
    a: {
      en: 'People know me, but very few are actually fun to talk to.',
      zh: '有人认识我，但真正聊得来的人其实不多。',
    },
  },
  {
    keywords: ['笑容', '微笑', '笑起来', 'smile'],
    quick: false,
    q: { en: 'Your smile is really contagious.', zh: '你的笑容真的很有感染力。' },
    a: {
      en: 'Thank you~ you just made my whole day 😊',
      zh: '谢谢～你这句话让我今天心情都变好了。',
    },
  },
  {
    keywords: ['主页', '资料', '停留', 'profile', 'your page'],
    quick: false,
    q: { en: 'Your profile kept me here for minutes.', zh: '你的主页让我停留了好几分钟。' },
    a: {
      en: 'Haha, then I should thank you for reading my profile so carefully.',
      zh: '哈哈，那我应该谢谢你这么认真看我的资料。',
    },
  },
  {
    keywords: ['今天过得', '过得怎么样', '过得好吗', 'how is your day', "how's your day", 'how was your day'],
    quick: false,
    q: { en: 'How’s your day going?', zh: '今天过得怎么样？' },
    a: { en: 'Pretty good! How about you? 😊', zh: '挺好的，你呢？😊' },
  },
  {
    keywords: ['在忙什么', '忙什么呢', '在干嘛', '在做什么', 'what are you up to', 'what are you doing'],
    quick: false,
    q: { en: 'What are you up to?', zh: '在忙什么？' },
    a: { en: 'Just got off work, about to relax for a bit.', zh: '刚下班，准备放松一下。' },
  },
  {
    keywords: ['什么咖啡', '喝咖啡', '咖啡', 'coffee'],
    quick: false,
    q: { en: 'What coffee do you like?', zh: '你喜欢喝什么咖啡？' },
    a: { en: 'I love iced americano and cold brew.', zh: '我喜欢冰美式和cold brew.' },
  },
  {
    keywords: ['看电影', '电影', 'movie', 'movies', 'film'],
    quick: false,
    q: { en: 'Do you like movies?', zh: '你喜欢看电影吗？' },
    a: { en: 'I do — romance and suspense films are both great.', zh: '喜欢，爱情片和悬疑片都不错。' },
  },
  {
    keywords: ['下雨还是晴天', '晴天还是下雨', '下雨', '晴天', 'rainy', 'sunny', 'weather'],
    quick: false,
    q: { en: 'Do you prefer rainy or sunny days?', zh: '你喜欢下雨还是晴天？' },
    a: { en: 'Sunny — going out for a walk always lifts my mood.', zh: '晴天，可以出去走走，心情都会变好。' },
  },
];

export const quickQuestions = qaBank.filter((qa) => qa.quick);

export function matchQA(message) {
  const msg = message.toLowerCase();
  return qaBank.find((qa) => qa.keywords.some((k) => msg.includes(k))) || null;
}
