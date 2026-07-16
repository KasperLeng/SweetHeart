# 照片 / 视频替换指南（Photos & Videos Guide）

网站目前使用渐变占位图。把真实照片/视频按下面的命名放进对应文件夹，**刷新页面即自动生效**，不需要改任何代码。

## 文件夹位置

```
public/girls/<女生id>/
```

12 位女生的 id 和对应城市：

| id        | 姓名     | 城市      |
| --------- | -------- | --------- |
| yuqing    | 雨晴     | Vancouver |
| lemon     | Lemon 柠檬 | Toronto |
| mengmeng  | 梦梦     | Calgary   |
| emily     | Emily    | Vancouver |
| sophia    | Sophia   | Vancouver |
| chloe     | Chloe    | Vancouver |
| isabella  | Isabella | Toronto   |
| mia       | Mia      | Toronto   |
| ava       | Ava      | Toronto   |
| lily      | Lily     | Calgary   |
| grace     | Grace    | Calgary   |
| zoe       | Zoe      | Calgary   |
| natalie   | Natalie  | Montreal  |
| camille   | Camille  | Montreal  |
| victoria  | Victoria | Montreal  |

## 每个文件夹里的文件命名

| 文件名          | 用途                                   | 数量                       |
| --------------- | -------------------------------------- | -------------------------- |
| `avatar.jpg`    | 头像 / 首页卡片 / 主页大图（竖图最佳） | 1 张（必备，最重要）       |
| `photo1.jpg` …  | 公开相册                               | 4–6 张（每人数量见下表）   |
| `locked1.jpg` … | 秘密相册（未解锁时自动模糊）           | 4 张                       |
| `video1.mp4` …  | 秘密视频                               | 1–2 个                     |
| `verified.mp4`  | 认证视频（免费播放）                   | 1 个                       |

每人公开照片张数（photoN.jpg 编号到几）：

- 6 张：isabella、natalie、victoria
- 5 张：emily、sophia、ava、lily、camille
- 4 张：chloe、mia、grace、zoe、lemon、mengmeng
- 2 张：yuqing（已放入）

秘密视频个数（videoN.mp4）：

- 2 个：emily、sophia、isabella、ava、lily、natalie、victoria
- 1 个：chloe、mia、grace、zoe、camille、lemon、mengmeng
- 0 个：yuqing（没有秘密视频的女生，该板块自动隐藏；想加就放 video1.mp4 并告诉我）

> 注：新增女生时，建好文件夹放照片后告诉我名字即可，我会补上她的资料条目。

## 建议规格

- 照片：JPG，竖图 3:4 左右比例，宽 800–1200px 即可（太大会拖慢加载）
- 视频：MP4（H.264），横屏或竖屏均可，建议 20 秒内、50MB 以下
- 文件名全部小写，扩展名必须是 `.jpg` / `.mp4`

> 示例：`public/girls/emily/avatar.jpg`、`public/girls/emily/photo1.jpg`、`public/girls/emily/locked1.jpg`、`public/girls/emily/video1.mp4`、`public/girls/emily/verified.mp4`
