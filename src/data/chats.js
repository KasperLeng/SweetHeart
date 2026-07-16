// Preset chat threads (mock data). Messages: from 'me' | 'her'.

export const initialThreads = [
  {
    girlId: 'yuqing',
    unread: 2,
    messages: [
      { from: 'her', time: '21:02', text: { en: 'Hey you 🥰 I saw you viewed my profile…', zh: '嘿🥰 我看到你来过我的主页哦…' } },
      { from: 'her', time: '21:03', text: { en: 'Don’t be shy, come say hi to me~', zh: '别害羞嘛，快来和我打个招呼呀~' } },
    ],
  },
  {
    girlId: 'lemon',
    unread: 1,
    messages: [
      { from: 'me', time: '19:20', text: { en: 'A bartender? I bet you make a great old fashioned.', zh: '调酒师？你调的 Old Fashioned 一定很棒。' } },
      { from: 'her', time: '19:26', text: { en: 'Ohh a classic man 🍋 I like that. Come taste one, on the house.', zh: '哦~是懂经典款的男人🍋 我喜欢。来尝一杯，我请。' } },
    ],
  },
  {
    girlId: 'mengmeng',
    unread: 1,
    messages: [
      { from: 'her', time: '16:15', text: { en: 'Just ended my stream 💭 first thing I did was check if you messaged me~', zh: '刚下播💭 第一件事就是看你有没有给我发消息~' } },
    ],
  },
  {
    girlId: 'isabella',
    unread: 0,
    messages: [
      { from: 'me', time: '18:40', text: { en: 'Your Fashion Week photos are stunning.', zh: '你时装周的照片太惊艳了。' } },
      { from: 'her', time: '18:52', text: { en: 'Flattery will get you everywhere, darling 💋', zh: '会说话的男人运气都不会差，亲爱的💋' } },
      { from: 'her', time: '18:53', text: { en: 'Are you in Toronto? There’s a gallery opening Friday.', zh: '你在多伦多吗？周五有个画廊开幕式。' } },
    ],
  },
  {
    girlId: 'victoria',
    unread: 0,
    messages: [
      { from: 'her', time: 'Sun', text: { en: 'I don’t message first. Consider this your exception.', zh: '我从不先发消息，这次算你的特例。' } },
      { from: 'me', time: 'Sun', text: { en: 'Then I’d better make it worth your while.', zh: '那我可得让你觉得值得。' } },
      { from: 'her', time: 'Sun', text: { en: 'We’ll see about that 👑', zh: '拭目以待👑' } },
    ],
  },
];
