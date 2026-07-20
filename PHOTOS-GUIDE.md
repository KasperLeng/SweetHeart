# 照片 / 视频替换指南（Photos & Videos Guide）

没放照片的位置会显示渐变占位图。把照片/视频按下面的命名放进对应文件夹，**刷新页面即自动生效**，不需要改任何代码。

## 文件夹位置

```
public/girls/<女生id>/
```

11 位女生的 id 和对应城市：

| id       | 姓名 | 城市      | 照片状态       |
| -------- | ---- | --------- | -------------- |
| yuqing   | 雨晴 | Vancouver | 已放（部分）   |
| lemon    | 柠檬 | Toronto   | 已放（部分）   |
| mengmeng | 梦梦 | Calgary   | 已放（部分）   |
| xinyu    | 欣雨 | Vancouver | 待放           |
| wangjing | 王静 | Vancouver | 待放           |
| siqi     | 思琪 | Toronto   | 待放           |
| wanwan   | 婉婉 | Montreal  | 待放           |
| xiaolu   | 小鹿 | Calgary   | 待放           |
| anran    | 安然 | Montreal  | 待放           |
| tiantian | 甜甜 | Toronto   | 待放           |
| zixuan   | 紫萱 | Vancouver | 待放           |

## 每个文件夹里的文件命名

| 文件名          | 用途                                   | 说明                     |
| --------------- | -------------------------------------- | ------------------------ |
| `avatar.jpg`    | 头像 / 首页卡片 / 主页大图 / 相册第一张（竖图最佳） | 必备，最重要 |
| `photo1.jpg` …  | 公开相册                               | 编号从 1 开始连续         |
| `locked1.jpg` … | 秘密相册（未解锁时自动模糊）           | 编号从 1 开始连续         |
| `video1.mp4` …  | 秘密视频                               | 编号从 1 开始连续         |
| `verified.mp4`  | 认证视频（免费播放）                   | 1 个                     |

目前每人配置的数量（可随时告诉我调整）：

- **雨晴**：公开 2 张、秘密 1 张、秘密视频 0 个（已按现有照片配置）
- **欣雨 / 王静**：公开 5 张、秘密 4 张、秘密视频 2 个
- **其他所有人**：公开 4 张、秘密 4 张、秘密视频 1 个

> 实际放的照片数量和配置不一致时告诉我，我改一行数字即可。

## 建议规格

- 照片：JPG，竖图 3:4 左右比例，宽 800–1200px 即可（太大会拖慢加载）
- 视频：MP4（H.264），建议 20 秒内、50MB 以下
- 文件名全部小写，扩展名必须是 `.jpg` / `.mp4`

> 示例：`public/girls/siqi/avatar.jpg`、`public/girls/siqi/photo1.jpg`、`public/girls/siqi/locked1.jpg`、`public/girls/siqi/video1.mp4`、`public/girls/siqi/verified.mp4`
