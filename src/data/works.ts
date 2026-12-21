// One source of truth for the four films: the index lists them, the TV room
// plays them, and neither keeps its own copy of the blurb.

/** a clip that is not numbered ep1..epN: the films and the trailers name their own chapters */
export type WorkChapter = { label: string; src: string; poster?: string };

/** a cover that stands in for a film hosted somewhere else */
export type WallCover = {
  img: string;
  thumb: string;
  caption: string;
  /** the film's own page on the platform that published it */
  href?: string;
  platform?: string;
};

/** an image that only exists as a still: the gallery page hangs it */
export type GalleryItem = {
  src: string;
  caption?: string;
  /** the file's own pixel size, so the page can reserve the right box and never upscale */
  w: number;
  h: number;
};

/** for a series that only ever published on bilibili / wechat: the covers are the work */
export type WorkWall = {
  covers: WallCover[];
  /** one tall collage of everything made that year, shown as a slowly drifting strip */
  strip?: string;
  stripNote?: string;
};

export type WorkData = {
  slug: string;
  title: string;
  en: string;
  cat: string;
  /** short pitch, shown beside the cover in the index */
  desc: string;
  /** credits / facts, shown as small bullets */
  meta: string[];
  /** the cover's own orientation, so the index can hang it the right way up */
  shape?: "portrait" | "landscape";
  cover: string;
  /** single film at <root>/<slug>/ep1.mp4 */
  video?: string;
  /** series at <root>/<slug>/ep1.mp4 ... epN.mp4 */
  episodesBase?: string;
  episodes?: number;
  /** clips that carry their own name instead of an episode number */
  chapters?: WorkChapter[];
  /** no clip on our own storage: the detail page hangs the covers instead of the TV */
  wall?: WorkWall;
  /** no clip and no wall: a page of stills */
  gallery?: GalleryItem[];
  /** a special arrangement for the gallery page; default is a plain print wall */
  galleryLayout?: "poster-set";
  /** a short line under the gallery */
  galleryNote?: string;
  /** explicit narrow-screen cover, for images hosted off-site */
  thumb?: string;
  /** a few hard facts, set as a small definition list on the wall page */
  facts?: { k: string; v: string }[];
  external?: string;
};

// NEXT_PUBLIC_MEDIA_BASE wants the storage root (https://cdn.czzzh.work), a
// trailing /monster-diner is tolerated so the older value keeps working.
const MEDIA_ROOT = (
  process.env.NEXT_PUBLIC_MEDIA_BASE ??
  "https://pub-99c53aec3f634300b636798977401e47.r2.dev"
).replace(/\/monster-diner$/, "");

const film = (slug: string) => `${MEDIA_ROOT}/${slug}/ep1.mp4`;

/** a clip that already sits at its own path under the storage root */
const clip = (path: string) => `${MEDIA_ROOT}/${path}`;

export const works: Record<string, WorkData> = {
  monster_diner: {
    slug: "monster_diner",
    title: "怪兽小馆",
    en: "INK ANIMATION · 2023",
    cat: "动画",
    desc: "水墨动画。桃子、火不伙和阿福守着一家专给妖怪开的小饭馆，菜的口碑一直不错；一本食谱的出现，把这里的平静打破了。",
    meta: ["水墨动画 / 上色 / 色检 / 后期", "B站 752.8 万播放", "金龙奖最佳系列动画"],
    shape: "portrait",
    cover: "/assets/works/monster-diner.webp",
    episodesBase: `${MEDIA_ROOT}/monster-diner`,
    episodes: 12,
    external: "https://www.bilibili.com/bangumi/play/ss43359",
  },
  bottle: {
    slug: "bottle",
    title: "Bottle",
    en: "STOP MOTION · 2021",
    cat: "动画",
    desc: "本科毕业创作动画短片。定格拍摄，在梦幻和现实之间搭了一个「虚与实」的空间，写对未来的焦虑，也写和过去那段时间的告别。",
    meta: ["定格动画拍摄 / 后期制作", "导演 / 动画", "鲁迅美术学院毕业作品"],
    cover: "/assets/works/bottle.webp",
    video: film("bottle"),
  },
  wamao: {
    slug: "wamao",
    title: "瓦猫",
    en: "STOP MOTION · 2020",
    cat: "动画",
    desc: "定格动画。传说南邵古国时妖怪为祸人间，百姓与妖物相斗，死伤惨重；上天不愿看人间疾苦，派神兽下凡，藏在门缝里替人家挡灾。",
    meta: ["脚本 / 分镜 / 场景美术", "后期合成"],
    cover: "/assets/works/wamiao.webp",
    video: film("wamao"),
  },
  guahua: {
    slug: "guahua",
    title: "挂画",
    en: "OPERA ANIMATION · 2019",
    cat: "动画",
    desc: "国家艺术基金项目，二维动画。改编自传统戏曲《挂画》：耶律含嫣与猎户花云彼此爱慕，哥哥不允；哥哥大婚当天，含嫣假意布置新房，让花云男扮女装混进府里，二人趁机逃走。",
    meta: ["后期合成", "国家艺术基金", "二维动画"],
    cover: "/assets/works/gua-hua.webp",
    video: film("guahua"),
  },

  // ---- 商业影像: the clips live under portfolio/ and misc/ on the storage root,
  // ---- each one already named after what it is, so they carry chapters, not ep numbers
  quzhu_videos: {
    slug: "quzhu_videos",
    title: "《驱入虚空》PV 与实机",
    en: "GAME TRAILERS · 2025",
    cat: "视频",
    desc: "这是《驱入虚空》的版本 PV 和实机片。公测、实机、一周年、2.0 几个版本的 PV，三个角色展示，加上「搜集暗令」系列实机，共 13 条。",
    meta: ["PV 剪辑 / 动效包装 / 字幕", "角色展示与实机演示"],
    shape: "landscape",
    cover: "/assets/works/quzhu-videos.webp",
    chapters: [
      { label: "公测 PV", src: clip("quzhu/videos/pv-open-beta.mp4") },
      { label: "实机 PV", src: clip("quzhu/videos/pv-gameplay.mp4") },
      { label: "一周年 PV", src: clip("quzhu/videos/pv-anniversary-1st.mp4") },
      { label: "2.0 版本 PV", src: clip("quzhu/videos/pv-2.0.mp4") },
      { label: "审核版 PV", src: clip("quzhu/videos/pv-review.mp4") },
      { label: "角色 · 沙娜", src: clip("quzhu/videos/character-shana.mp4") },
      { label: "角色 · 帕梅拉", src: clip("quzhu/videos/character-pamela-2.mp4") },
      { label: "角色 · 邵凯琳", src: clip("quzhu/videos/character-shaokailin.mp4") },
      { label: "暗令八 · 公告", src: clip("quzhu/videos/announcement-ep08.mp4") },
      { label: "暗令九 · 实机", src: clip("quzhu/videos/gameplay-ep09.mp4") },
      { label: "暗令十 · 实机", src: clip("quzhu/videos/gameplay-ep10.mp4") },
      { label: "暗令十一 · 实机", src: clip("quzhu/videos/gameplay-ep11.mp4") },
      { label: "BP7 · 帕梅拉", src: clip("quzhu/videos/gameplay-bp7-pamela.mp4") },
    ],
  },
  jianglan: {
    slug: "jianglan",
    title: "绿城 · 江澜鸣翠",
    en: "PROPERTY FILM · 2023",
    cat: "视频",
    desc: "绿城·江澜鸣翠 99 户型的 MG 动画产品片，用插画形式把采光、视野和园区景观拆成几个场景展示。",
    meta: ["二维动画 / 场景拼接", "户型视频 · Bcopy"],
    shape: "landscape",
    cover: "/assets/works/jianglan.webp",
    video: clip("portfolio/jianglanmingcui-apartment.mp4"),
  },
  alibaba: {
    slug: "alibaba",
    title: "阿里国际站采购节",
    en: "CAMPAIGN FILM · 2023",
    cat: "视频",
    desc: "阿里巴巴国际站 9 月采购节宣传视频，这是资金篇的定稿。整片按卖点分段。",
    meta: ["剪辑 / 字幕包装", "2K 素材交付"],
    shape: "landscape",
    cover: "/assets/works/alibaba.webp",
    video: clip("portfolio/alibaba-international-funding.mp4"),
  },
  alipay: {
    slug: "alipay",
    title: "支付宝广告开场片",
    en: "OPENING SEQUENCE · 2023",
    cat: "视频",
    desc: "支付宝企业进程宣传片的开场段。",
    meta: ["开场剪辑 / 三维动效"],
    shape: "landscape",
    cover: "/assets/works/alipay.webp",
    video: clip("portfolio/alipay-opening-film.mp4"),
  },
  cafa: {
    slug: "cafa",
    title: "中国美院毕业季",
    en: "GRADUATION FILM · 2024",
    cat: "视频",
    desc: "中国美术学院 2024 届毕业季宣传片，竖屏版。画面以一张不断生长的海报为由头，每个作品的线条一根根连起来。",
    meta: ["竖屏版剪辑 / 版式动效"],
    shape: "portrait",
    cover: "/assets/works/cafa.webp",
    video: clip("portfolio/cafa-graduation-film.mp4"),
  },
  midea: {
    slug: "midea",
    title: "美的智慧家",
    en: "BRAND SHORTS · 2024",
    cat: "视频",
    desc: "美的智慧家「天降美事·有龙则灵」系列短片，竖屏发布。三条各对一个产品卖点，其中负责脚本和后期合成。",
    meta: ["竖屏短视频 / 后期合成"],
    shape: "portrait",
    cover: "/assets/works/midea.webp",
    chapters: [
      {
        label: "短片 01",
        src: clip("portfolio/midea-smart-home/video-01.mp4"),
        poster: clip("portfolio/midea-smart-home/cover-01.png"),
      },
      {
        label: "短片 02",
        src: clip("portfolio/midea-smart-home/video-02.mp4"),
        poster: clip("portfolio/midea-smart-home/cover-02.png"),
      },
      {
        label: "短片 03",
        src: clip("portfolio/midea-smart-home/video-03.mp4"),
        poster: clip("portfolio/midea-smart-home/cover-03.png"),
      },
    ],
  },
  alibaba_tech: {
    slug: "alibaba_tech",
    title: "阿里黑科技",
    en: "EXPLAINER SERIES · 2024",
    cat: "视频",
    desc: "阿里巴巴「黑科技」系列短视频，一条六分钟左右。拼贴素材配快节奏的字幕卡，一条讲 AI 写歌和音乐版权，一条讲人生照片该存哪儿。",
    meta: ["科普短视频 / 视觉与动效", "B站发布"],
    shape: "landscape",
    cover: "/assets/works/alibaba-tech.webp",
    chapters: [
      {
        label: "AI 与音乐版权",
        src: clip("portfolio/alibaba-tech/ai-music-copyright.mp4"),
      },
      {
        label: "照片存去哪里",
        src: clip("portfolio/alibaba-tech/photo-storage.mp4"),
      },
    ],
  },
  qidi: {
    slug: "qidi",
    title: "中国日报 · 起底工作室",
    en: "MEDIA UNLOCKED · NEWS VIDEO",
    cat: "视频",
    desc: "中国日报「起底工作室」栏目的视频，其中负责策划、剪辑、拍摄和动画包装。一期一个议题。",
    meta: ["调查类短视频 / 纪录片", "竖版封面 / 信息图"],
    facts: [
      {
        k: "代表作",
        v: "《我在人民大会堂前放了个柱状图》、《被误解的崛起》系列纪录片（三集）",
      },
      {
        k: "体量",
        v: "单个视频号年流量破 2600 万，纪录片在海内外全平台累计近 2 亿播放",
      },
      {
        k: "我的环节",
        v: "前期策划、视频分镜、现场拍摄、剪辑，以及每期封面的多版本尝试",
      },
      {
        k: "分发",
        v: "B 站「甲15号研究所」、微信公众号、TikTok @MediaUnlock",
      },
    ],
    shape: "portrait",
    cover: "/assets/works/qidi/qidi-01.webp",
    external: "https://space.bilibili.com/1880825157",
    wall: {
      covers: [
        {
          img: "/assets/works/qidi/qidi-01.webp",
          thumb: "/assets/works/qidi/qidi-01-400.webp",
          caption: "实地调查：美企在中国到底活得如何？",
          href: "https://www.bilibili.com/video/BV1Zx4y1873e/",
          platform: "B站",
        },
        {
          img: "/assets/works/qidi/qidi-02.webp",
          thumb: "/assets/works/qidi/qidi-02-400.webp",
          caption: "还原真相！揭穿菲律宾在中国南海的骗局",
          href: "https://www.bilibili.com/video/BV1b4421D7mZ/",
          platform: "B站",
        },
        {
          img: "/assets/works/qidi/qidi-03.webp",
          thumb: "/assets/works/qidi/qidi-03-400.webp",
          caption: "好消息：我们的账号解封了！",
          href: "https://www.bilibili.com/video/BV1V1421t7ge/",
          platform: "B站",
        },
        {
          img: "/assets/works/qidi/qidi-04.webp",
          thumb: "/assets/works/qidi/qidi-04-400.webp",
          caption: "“中国”竟然成为美国立法关键词？",
          href: "https://www.bilibili.com/video/BV1TrpLe6EDZ/",
          platform: "B站",
        },
      ],
      strip: "/assets/works/qidi/qidi-strip.webp",
      stripNote: "2024 一年做的封面，这里是一部分。",
    },
  },
  shenzhen: {
    slug: "shenzhen",
    title: "深圳机场乘机码",
    en: "PROCESS FILM · 2023",
    cat: "视频",
    desc: "深圳机场乘机码的流程演示片。负责剪辑包装，镜头跟着一个旅客进 T3，从刷码、安检到登机，覆盖全部登机流程。",
    meta: ["流程演示 / 实拍剪辑", "ProRes 母版转网页版"],
    shape: "landscape",
    cover: "/assets/works/shenzhen.webp",
    video: clip("misc/shenzhen-airport-boarding.mp4"),
  },
  river_gods: {
    slug: "river_gods",
    title: "河神纪元",
    en: "THE AGE OF RIVER GODS · 剧本杀",
    cat: "AIGC",
    desc: "一个灾后重生的神话世界。洪水退尽，大地上只剩一个湖，活下来的人聚到水边，火把和兽皮就是全部家当。这套图从世界地图起手，一直铺到六个角色、界面和包装。",
    meta: ["世界地图 / 角色设定 / 界面 / 包装", "欢乐机制 · 盒装剧本", "4 男 2 女"],
    shape: "landscape",
    cover: "/assets/works/river-gods-poster.webp",
    thumb: "/assets/works/river-gods-poster-400.webp",
    galleryLayout: "poster-set",
    gallery: [
      {
        src: `${MEDIA_ROOT}/portfolio/river-gods/poster.webp`,
        caption: "竖版海报",
        w: 334,
        h: 748,
      },
      {
        src: "/assets/works/river-gods-poster.webp",
        caption: "横版海报",
        w: 1024,
        h: 576,
      },
      {
        src: `${MEDIA_ROOT}/portfolio/river-gods/characters.webp`,
        caption: "六位角色：阿咲、阿雅、了了、阿岱、阿咚、阿荼，上排立绘、下排剪影",
        w: 789,
        h: 392,
      },
      {
        src: `${MEDIA_ROOT}/portfolio/river-gods/map.webp`,
        caption: "世界地图，五处营地落在湖边",
        w: 311,
        h: 303,
      },
      {
        src: `${MEDIA_ROOT}/portfolio/river-gods/ui-sheet.webp`,
        caption: "界面状态与解谜流程，一版二十帧",
        w: 311,
        h: 334,
      },
      {
        src: `${MEDIA_ROOT}/portfolio/river-gods/detail.webp`,
        caption: "详情页，正面海报配故事简介",
        w: 399,
        h: 270,
      },
      {
        src: `${MEDIA_ROOT}/portfolio/river-gods/box.webp`,
        caption: "剧本盒样机",
        w: 259,
        h: 233,
      },
    ],
    galleryNote: "图都是原始尺寸，点开可以看大图。",
  },
  flood: {
    slug: "flood",
    title: "内涝，治不好了吗？",
    en: "NEWS VIDEO · COVER",
    cat: "视频",
    desc: "一条讲城市内涝的新闻视频封面。负责封面制作以及视觉设计。",
    meta: ["封面 / 标题排版", "横版 16:9 与竖版各一版"],
    shape: "landscape",
    cover: `${MEDIA_ROOT}/portfolio/flood/cover-wide.webp`,
    thumb: `${MEDIA_ROOT}/portfolio/flood/cover-wide.webp`,
    gallery: [
      {
        src: `${MEDIA_ROOT}/portfolio/flood/cover-wide.webp`,
        caption: "横版，信息流和详情页用",
        w: 508,
        h: 290,
      },
      {
        src: `${MEDIA_ROOT}/portfolio/flood/cover-tall.webp`,
        caption: "竖版，标题分段排，手机上不挤",
        w: 162,
        h: 290,
      },
    ],
  },
  haida_group: {
    slug: "haida_group",
    title: "海大集团 · 海大下乡记",
    en: "CAMPAIGN FILM · COVER",
    cat: "视频",
    desc: "给飞书做的海大集团宣传片封面。五个出镜的人剪进同一张画面，手写标题压在玉米地上，副标是「农业也能超先进！！」。",
    meta: ["封面 / 人物合成 / 手写标题", "横版与竖版"],
    shape: "landscape",
    cover: `${MEDIA_ROOT}/portfolio/haida-group/cover-wide.webp`,
    thumb: `${MEDIA_ROOT}/portfolio/haida-group/cover-wide.webp`,
    gallery: [
      {
        src: `${MEDIA_ROOT}/portfolio/haida-group/cover-wide.webp`,
        caption: "横版封面",
        w: 508,
        h: 286,
      },
      {
        src: `${MEDIA_ROOT}/portfolio/haida-group/cover-tall.webp`,
        caption: "竖版封面，发布后截的图",
        w: 183,
        h: 287,
      },
    ],
  },
};

/** the index reads top to bottom in exactly this order */
export const animationOrder = ["monster_diner", "bottle", "wamao", "guahua"] as const;

/** the video tab reads in this order */
export const videoOrder = [
  "quzhu_videos",
  "qidi",
  "shenzhen",
  "alibaba",
  "cafa",
  "midea",
  "alibaba_tech",
  "haida_group",
  "jianglan",
  "flood",
  "alipay",
] as const;

/** the aigc tab reads in this order */
export const aigcOrder = ["river_gods"] as const;

