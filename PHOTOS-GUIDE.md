# 照片 / 视频替换指南（Photos & Videos Guide）

没放照片的位置会显示渐变占位图。把照片/视频按下面的命名放进对应文件夹，**刷新页面即自动生效**，不需要改任何代码。

## 文件夹位置

```
public/girls/<女生id>/
```

27 位女生的 id 和对应城市（最后 5 位是新建的，已置顶显示在首页推荐）：

| id        | 姓名    | 年龄 | 城市      | 备注 |
| --------- | ------- | ---- | --------- | ---- |
| siqi      | 思琪    | 24   | Toronto   |      |
| tiantian  | 甜甜    | 21   | Toronto   |      |
| yuqing    | 雨晴    | 23   | Vancouver |      |
| xinyu     | 欣雨    | 24   | Vancouver |      |
| mengmeng  | 梦梦    | 21   | Calgary   |      |
| wangjing  | 王静    | 26   | Vancouver |      |
| zixuan    | 紫萱    | 25   | Vancouver |      |
| lemon     | 柠檬    | 22   | Vancouver |      |
| wanwan    | 婉婉    | 26   | Montreal  |      |
| xiaolu    | 小鹿    | 22   | Calgary   |      |
| anran     | 安然    | 35   | Montreal  |      |
| vivian    | Vivian  | 31   | Vancouver |      |
| ruolan    | 若兰    | 34   | Vancouver |      |
| meiling   | 美玲    | 36   | Toronto   |      |
| sabrina   | Sabrina | 32   | Calgary   |      |
| yaqin     | 雅琴    | 33   | Montreal  |      |
| chloe     | Chloe   | 23   | Toronto   |      |
| yuyan     | 语嫣    | 25   | Montreal  |      |
| nannan    | 楠楠    | 27   | Calgary   |      |
| qianqian  | 芊芊    | 19   | Vancouver |      |
| jiayi     | 佳仪    | 20   | Toronto   |      |
| jessica   | Jessica | 21   | Montreal  |      |
| bella     | Bella   | 24   | Toronto   | ⭐ 新建 |
| aria      | Aria    | 26   | Calgary   | ⭐ 新建 |
| nicole    | Nicole  | 29   | Montreal  | ⭐ 新建 |
| selina    | Selina  | 22   | Toronto   | ⭐ 新建 |
| monica    | Monica  | 33   | Calgary   | ⭐ 新建 |

## 每个文件夹里的文件命名

| 文件名          | 用途                                   | 说明                     |
| --------------- | -------------------------------------- | ------------------------ |
| `avatar.jpg`    | 头像 / 首页卡片 / 主页大图 / 相册第一张（竖图最佳） | 必备，最重要 |
| `photo1.jpg` …  | 公开相册                               | 编号从 1 开始连续         |
| `locked1.jpg` … | 秘密相册（未解锁时自动模糊）           | 编号从 1 开始连续         |
| `video1.mp4` …  | 秘密视频                               | 编号从 1 开始连续         |
| `verified.mp4`  | SugarBaby Verification（免费播放）     | 1 个，文件名保持 verified.mp4 |

照片数量不用配置：公开相册和秘密相册会自动探测文件夹里真实存在的 `photo1~10.jpg` / `locked1~10.jpg`，放几张就显示几张，没有就自动隐藏该板块。

只有**秘密视频**需要在 `src/data/girls.js` 里配置 `lockedVideos` 数字：

- **Bella / Aria / Nicole / Selina / Monica**（新建 5 位）：`lockedVideos: 0` — 目前只有认证视频（`verified.mp4`），还没有秘密视频，所以主页不显示秘密视频板块
- **欣雨 / 王静**：`lockedVideos: 2`
- **其他所有人**：`lockedVideos: 1`

> 放好 `video1.mp4` 之后告诉我，我把对应的 `lockedVideos` 数字改上去即可。

## 建议规格

- 照片：JPG，竖图 3:4 左右比例，宽 800–1200px 即可（太大会拖慢加载）
- 视频：MP4（H.264），建议 20 秒内、50MB 以下
- 文件名全部小写，扩展名必须是 `.jpg` / `.mp4`

> 示例：`public/girls/siqi/avatar.jpg`、`public/girls/siqi/photo1.jpg`、`public/girls/siqi/locked1.jpg`、`public/girls/siqi/video1.mp4`、`public/girls/siqi/verified.mp4`
