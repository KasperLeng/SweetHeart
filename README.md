# 甜心网 SweetHeart — MVP 展示版

手机版高保真演示原型（Mobile First），用于投资人演示。无登录、无后台、无真实支付，全部为 Mock 数据。

## 运行

```bash
npm install
npm run dev
```

打开 http://localhost:5173 （桌面浏览器会显示居中的手机框架；手机访问为全屏）。

打包演示版：`npm run build`，产物在 `dist/`。

## 功能

- **首页**：Banner、精选甜心横滑、城市搜索（Vancouver / Toronto / Calgary / Montreal）、双列女生卡片（认证标识 + 在线状态）
- **个人主页**：资料 / 兴趣 / 公开相册 / 秘密相册 / 秘密视频（积分解锁）/ SugarBaby Verification 认证视频（免费播放，在线状态旁有快捷播放按钮）
- **配对（Matches）**：Admirers（收藏我的）/ Favorites（我收藏的）/ Visitors（访客）/ Viewed（我看过的）四个独立子页面
- **积分系统**：初始 500 分，解锁弹窗展示价格与余额，扣分动画；余额不足可模拟充值 +1000
- **聊天**：会话列表 + 聊天窗口，发送后对方「正在输入…」并自动回复（假数据）
- **中英双语**：右上角一键切换，默认英文
- **我的**：男性用户资料、积分余额卡、充值、设置项

## 替换真实照片 / 视频

见 [PHOTOS-GUIDE.md](PHOTOS-GUIDE.md) — 把文件按命名放进 `public/girls/<id>/`，刷新即生效。

## 目录结构

```
src/
  data/girls.js      # 27 位女生的全部 Mock 数据（资料、价格、自动回复语料）
  data/chats.js      # 预置聊天会话
  i18n.js            # 中英文案
  context/           # 全局状态（语言、积分、解锁）与聊天状态
  components/        # 卡片、弹窗、导航、图片占位等
  pages/             # 首页 / 个人主页 / 聊天 / 我的
```
