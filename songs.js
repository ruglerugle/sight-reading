'use strict';
// このファイルは piano-billing の npm run build-free で作る。直接書き換えない（完全版の楽譜は piano-billing/src/songs-full.ts）
// 無料で公開する範囲：mary-lamb・twinkle・ode-to-joy・jazz-blues-c・burgmuller-candeur・burgmuller-arabesque・burgmuller-pastorale・beyer-op101-no61 は全部、ほかの曲は最初のフレーズだけ（locked: true。続きは有料版で /api/songs から受け取る）
const SONGS = [
  {
    "id": "mary-lamb",
    "title": "メリーさんのひつじ",
    "composer": "アメリカ民謡",
    "credit": "いちばんやさしい練習曲。右手はミ・レ・ドの3つの音とソだけ。左手は練習用の編曲",
    "key": "C",
    "time": "4/4",
    "tempo": 96,
    "rh": [
      "e4/q. d4/8 c4/q d4/q",
      "e4/q e4/q e4/h",
      "d4/q d4/q d4/h",
      "e4/q g4/q g4/h",
      "e4/q. d4/8 c4/q d4/q",
      "e4/q e4/q e4/q e4/q",
      "d4/q d4/q e4/q d4/q",
      "c4/w"
    ],
    "lh": [
      "c3/w",
      "c3/w",
      "g2/w",
      "c3/w",
      "c3/w",
      "c3/w",
      "g2/w",
      "c3/w"
    ],
    "phrases": [
      [
        0,
        4
      ],
      [
        4,
        8
      ]
    ]
  },
  {
    "id": "twinkle",
    "title": "きらきら星",
    "composer": "フランス民謡",
    "credit": "モーツァルト『きらきら星変奏曲』の主題。左手は練習用の編曲",
    "key": "C",
    "time": "4/4",
    "tempo": 92,
    "rh": [
      "c4/q c4/q g4/q g4/q",
      "a4/q a4/q g4/h",
      "f4/q f4/q e4/q e4/q",
      "d4/q d4/q c4/h",
      "g4/q g4/q f4/q f4/q",
      "e4/q e4/q d4/h",
      "g4/q g4/q f4/q f4/q",
      "e4/q e4/q d4/h",
      "c4/q c4/q g4/q g4/q",
      "a4/q a4/q g4/h",
      "f4/q f4/q e4/q e4/q",
      "d4/q d4/q c4/h"
    ],
    "lh": [
      "c3/q g3/q e3/q g3/q",
      "f3/q a3/q e3/h",
      "f3/q a3/q e3/q g3/q",
      "g2/q b2/q c3/h",
      "c3/q g3/q b2/q g3/q",
      "c3/q g3/q g2/h",
      "c3/q g3/q b2/q g3/q",
      "c3/q g3/q g2/h",
      "c3/q g3/q e3/q g3/q",
      "f3/q a3/q e3/h",
      "f3/q a3/q e3/q g3/q",
      "g2/q b2/q c3/h"
    ],
    "phrases": [
      [
        0,
        4
      ],
      [
        4,
        8
      ],
      [
        8,
        12
      ]
    ]
  },
  {
    "id": "ode-to-joy",
    "title": "歓喜の歌",
    "composer": "ベートーヴェン",
    "credit": "交響曲第9番 第4楽章より。ハ長調に移調、左手は練習用の編曲",
    "key": "C",
    "time": "4/4",
    "tempo": 100,
    "rh": [
      "e4/q e4/q f4/q g4/q",
      "g4/q f4/q e4/q d4/q",
      "c4/q c4/q d4/q e4/q",
      "e4/q. d4/8 d4/h",
      "e4/q e4/q f4/q g4/q",
      "g4/q f4/q e4/q d4/q",
      "c4/q c4/q d4/q e4/q",
      "d4/q. c4/8 c4/h",
      "d4/q d4/q e4/q c4/q",
      "d4/q e4/8 f4/8 e4/q c4/q",
      "d4/q e4/8 f4/8 e4/q d4/q",
      "c4/q d4/q g3/h",
      "e4/q e4/q f4/q g4/q",
      "g4/q f4/q e4/q d4/q",
      "c4/q c4/q d4/q e4/q",
      "d4/q. c4/8 c4/h"
    ],
    "lh": [
      "c3/h g3/h",
      "b2/h g2/h",
      "c3/h g3/h",
      "c3/h g2/h",
      "c3/h g3/h",
      "b2/h g2/h",
      "c3/h g3/h",
      "g2/h c3/h",
      "g2/h c3/h",
      "g2/h c3/h",
      "g2/h b2/h",
      "c3/h g2/h",
      "c3/h g3/h",
      "b2/h g2/h",
      "c3/h g3/h",
      "g2/h c3/h"
    ],
    "phrases": [
      [
        0,
        4
      ],
      [
        4,
        8
      ],
      [
        8,
        12
      ],
      [
        12,
        16
      ]
    ]
  },
  {
    "id": "saints",
    "title": "聖者の行進",
    "composer": "アメリカ民謡",
    "credit": "黒人霊歌。左手は練習用の編曲",
    "key": "C",
    "time": "4/4",
    "tempo": 108,
    "rh": [
      "r/q c4/q e4/q f4/q",
      "g4/w",
      "r/q c4/q e4/q f4/q",
      "g4/w"
    ],
    "lh": [
      "c3/w",
      "c3/h g2/h",
      "c3/w",
      "c3/h g2/h"
    ],
    "phrases": [
      [
        0,
        4
      ]
    ],
    "locked": true,
    "fullPhrases": 4
  },
  {
    "id": "sakura",
    "title": "さくらさくら",
    "composer": "日本古謡",
    "credit": "日本の古い歌（作者不詳）。ラ・シ・ド・ミ・ファの「都節」の音階。左手は練習用の編曲（5度の持続音）",
    "key": "C",
    "time": "4/4",
    "tempo": 72,
    "rh": [
      "a4/q a4/q b4/h",
      "a4/q a4/q b4/h"
    ],
    "lh": [
      "(a2 e3)/w",
      "(a2 e3)/w"
    ],
    "phrases": [
      [
        0,
        2
      ]
    ],
    "locked": true,
    "fullPhrases": 4
  },
  {
    "id": "jingle-bells",
    "title": "ジングルベル",
    "composer": "ピアポント",
    "credit": "サビの16小節（1857年）。左手は練習用の編曲",
    "key": "C",
    "time": "4/4",
    "tempo": 120,
    "rh": [
      "e4/q e4/q e4/h",
      "e4/q e4/q e4/h",
      "e4/q g4/q c4/q. d4/8",
      "e4/w"
    ],
    "lh": [
      "c3/h g2/h",
      "c3/h g2/h",
      "c3/h g2/h",
      "c3/h g2/h"
    ],
    "phrases": [
      [
        0,
        4
      ]
    ],
    "locked": true,
    "fullPhrases": 4
  },
  {
    "id": "silent-night",
    "title": "きよしこの夜",
    "composer": "グルーバー",
    "credit": "1818年のクリスマスの歌。8分の6拍子（付点4分音符で1拍）。ハ長調に移調、左手は練習用の編曲",
    "key": "C",
    "time": "6/8",
    "tempo": 96,
    "click": 1.5,
    "rh": [
      "g4/q. a4/8 g4/q",
      "e4/h.",
      "g4/q. a4/8 g4/q",
      "e4/h."
    ],
    "lh": [
      "(c3 g3)/h.",
      "(c3 g3)/h.",
      "(c3 g3)/h.",
      "(c3 g3)/h."
    ],
    "phrases": [
      [
        0,
        4
      ]
    ],
    "locked": true,
    "fullPhrases": 6
  },
  {
    "id": "brahms-lullaby",
    "title": "ブラームスの子守歌",
    "composer": "ブラームス",
    "credit": "子守歌 Op.49-4。ハ長調に移調、左手は練習用の編曲",
    "key": "C",
    "time": "3/4",
    "tempo": 84,
    "pickup": true,
    "rh": [
      "e4/8 e4/8",
      "g4/q. e4/8 e4/q",
      "g4/h e4/8 g4/8",
      "c5/q b4/q. a4/8",
      "a4/q g4/q d4/8 e4/8"
    ],
    "lh": [
      "r/q",
      "c3/q (e3 g3)/q (e3 g3)/q",
      "c3/q (e3 g3)/q (e3 g3)/q",
      "g2/q (b2 f3)/q (b2 f3)/q",
      "c3/q (e3 g3)/q (e3 g3)/q"
    ],
    "phrases": [
      [
        0,
        5
      ]
    ],
    "locked": true,
    "fullPhrases": 4
  },
  {
    "id": "largo",
    "title": "家路",
    "composer": "ドヴォルザーク",
    "credit": "交響曲第9番『新世界より』第2楽章の主題。ハ長調に移調、左手は練習用の編曲",
    "key": "C",
    "time": "4/4",
    "tempo": 56,
    "rh": [
      "e4/q. g4/8 g4/h",
      "e4/q. d4/8 c4/h",
      "d4/q e4/q g4/q e4/q",
      "d4/w"
    ],
    "lh": [
      "(c3 g3)/w",
      "(f2 c3)/h (c3 g3)/h",
      "(g2 d3)/h (c3 g3)/h",
      "(g2 d3)/w"
    ],
    "phrases": [
      [
        0,
        4
      ]
    ],
    "locked": true,
    "fullPhrases": 2
  },
  {
    "id": "minuet-g",
    "title": "メヌエット ト長調",
    "composer": "ペツォールト",
    "credit": "『アンナ・マグダレーナ・バッハの音楽帳』より（長くバッハ作とされてきた曲）",
    "key": "G",
    "time": "3/4",
    "tempo": 104,
    "rh": [
      "d5/q g4/8 a4/8 b4/8 c5/8",
      "d5/q g4/q g4/q",
      "e5/q c5/8 d5/8 e5/8 f#5/8",
      "g5/q g4/q g4/q"
    ],
    "lh": [
      "(g3 b3 d4)/h a3/q",
      "b3/h.",
      "c4/h.",
      "b3/h."
    ],
    "phrases": [
      [
        0,
        4
      ]
    ],
    "locked": true,
    "fullPhrases": 4
  },
  {
    "id": "fur-elise",
    "title": "エリーゼのために",
    "composer": "ベートーヴェン",
    "credit": "冒頭の8小節",
    "key": "Am",
    "time": "3/8",
    "tempo": 40,
    "click": 0.5,
    "pickup": true,
    "rh": [
      "e5/16 d#5/16",
      "e5/16 d#5/16 e5/16 b4/16 d5/16 c5/16",
      "a4/8 r/16 c4/16 e4/16 a4/16",
      "b4/8 r/16 e4/16 g#4/16 b4/16",
      "c5/8 r/16 e4/16 e5/16 d#5/16"
    ],
    "lh": [
      "r/8",
      "r/q.",
      "a2/16 e3/16 a3/16 r/16 r/8",
      "e2/16 e3/16 g#3/16 r/16 r/8",
      "a2/16 e3/16 a3/16 r/16 r/8"
    ],
    "phrases": [
      [
        0,
        5
      ]
    ],
    "locked": true,
    "fullPhrases": 2
  },
  {
    "id": "gymnopedie",
    "title": "ジムノペディ第1番",
    "composer": "サティ",
    "credit": "冒頭の12小節",
    "key": "D",
    "time": "3/4",
    "tempo": 66,
    "rh": [
      "r/h.",
      "r/h.",
      "r/h.",
      "r/h."
    ],
    "lh": [
      "g2/q (b3 d4 f#4)/h",
      "d2/q (a3 c#4 f#4)/h",
      "g2/q (b3 d4 f#4)/h",
      "d2/q (a3 c#4 f#4)/h"
    ],
    "phrases": [
      [
        0,
        4
      ]
    ],
    "locked": true,
    "fullPhrases": 3
  },
  {
    "id": "entertainer",
    "title": "ジ・エンターテイナー",
    "composer": "スコット・ジョプリン",
    "credit": "Aの部分の冒頭。左手は簡略な編曲",
    "key": "C",
    "time": "2/4",
    "tempo": 66,
    "pickup": true,
    "rh": [
      "d5/16 d#5/16",
      "e5/16 c6/8 e5/16 c6/8 e5/16 c6/16~",
      "c6/q c6/16 d6/16 d#6/16 e6/16",
      "c6/16 d6/16 e6/8 b5/16 d6/8 c6/16~",
      "c6/q r/8 d5/16 d#5/16"
    ],
    "lh": [
      "r/8",
      "c3/8 (e3 g3)/8 g2/8 (e3 g3)/8",
      "c3/8 (e3 g3)/8 g2/8 (e3 g3)/8",
      "g2/8 (f3 b3)/8 d3/8 (f3 b3)/8",
      "c3/8 (e3 g3)/8 g2/8 (e3 g3)/8"
    ],
    "phrases": [
      [
        0,
        5
      ]
    ],
    "locked": true,
    "fullPhrases": 2
  },
  {
    "id": "burgmuller-candeur",
    "genre": "etude",
    "title": "素直な心",
    "composer": "ブルグミュラー",
    "credit": "25の練習曲 Op.100 第1番。Mutopia Project のパブリックドメイン楽譜（Litolff版）から。くり返しは1回だけ、13小節目の内声は省略",
    "key": "C",
    "time": "4/4",
    "tempo": 120,
    "rh": [
      "g5/8 e5/8 d5/8 c5/8 g5/8 e5/8 d5/8 c5/8",
      "c6/8 a5/8 g5/8 f5/8 c6/8 a5/8 g5/8 f5/8",
      "g5/8 e5/8 d5/8 c5/8 b4/8 c5/8 e5/8 f5/8",
      "g5/8 e5/8 d5/8 c5/8 b4/8 c5/8 d5/8 e5/8",
      "g5/8 f5/8 e5/8 d5/8 g5/8 f5/8 e5/8 d5/8",
      "f5/8 e5/8 d5/8 c5/8 f5/8 e5/8 d5/8 c5/8",
      "b4/8 a4/8 c5/8 b4/8 d5/8 c5/8 b4/8 a4/8",
      "g4/8 b4/8 c5/8 d5/8 g5/q r/q",
      "f5/8 d5/8 c5/8 b4/8 f5/8 d5/8 c5/8 b4/8",
      "(c5 e5)/w",
      "f5/8 d5/8 c5/8 b4/8 f5/8 d5/8 c5/8 b4/8",
      "(c5 e5)/w",
      "g5/h f#5/h",
      "a5/8 g5/8 c5/8 d5/8 f5/8 e5/8 g4/8 a4/8",
      "c5/8 b4/8 g4/8 a4/8 c5/8 b4/8 e5/8 d5/8",
      "c5/8 b4/8 c5/8 d5/8 e5/8 f5/8 g5/8 c5/8",
      "f5/8 d5/8 c5/8 b4/8 f5/8 d5/8 c5/8 b4/8",
      "c5/8 b4/8 c5/8 d5/8 e5/8 f5/8 g5/8 c5/8",
      "f5/8 d5/8 c5/8 b4/8 f5/8 d5/8 c5/8 b4/8",
      "c5/q r/h.",
      "(g4 c5 e5)/h r/h",
      "(e4 c5)/w"
    ],
    "lh": [
      "(c3 e3 g3)/w",
      "(c3 f3 a3)/w",
      "(c3 e3 g3)/w~",
      "(c3 e3 g3)/w",
      "(b2 f3 g3)/w",
      "(c3 e3 g3)/w",
      "(d3 f#3 c4)/w",
      "(g3 b3)/h. r/q",
      "g3/8 b3/8 c4/8 d4/8 g3/8 b3/8 c4/8 d4/8",
      "g3/8 a3/8 b3/8 c4/8 d4/8 c4/8 e4/8 c4/8",
      "g3/8 b3/8 c4/8 d4/8 g3/8 b3/8 c4/8 d4/8",
      "g3/8 a3/8 b3/8 c4/8 d4/8 c4/8 e4/8 c4/8",
      "a3/h (a3 c4)/h",
      "(g3 c4 e4)/w",
      "(g3 f4)/h (g3 f4)/h",
      "(c4 e4)/h r/h",
      "(c4 f4 ab4)/h (c4 f4 ab4)/h",
      "(c4 e4 g4)/w",
      "(c4 f4 ab4)/h (c4 f4 ab4)/h",
      "(c4 e4 g4)/q r/q c3/8 e3/8 f3/8 g3/8",
      "c3/h c3/8 e3/8 f3/8 g3/8~",
      "(c3 g3)/w"
    ],
    "phrases": [
      [
        0,
        4
      ],
      [
        4,
        8
      ],
      [
        8,
        12
      ],
      [
        12,
        16
      ],
      [
        16,
        20
      ],
      [
        20,
        22
      ]
    ]
  },
  {
    "id": "burgmuller-arabesque",
    "genre": "etude",
    "title": "アラベスク",
    "composer": "ブルグミュラー",
    "credit": "25の練習曲 Op.100 第2番。Mutopia Project のパブリックドメイン楽譜（Litolff版）から。くり返しは1回だけ",
    "key": "Am",
    "time": "2/4",
    "tempo": 112,
    "rh": [
      "r/h",
      "r/h",
      "a4/16 b4/16 c5/16 b4/16 a4/8 r/8",
      "a4/16 b4/16 c5/16 d5/16 e5/8 r/8",
      "d5/16 e5/16 f5/16 g5/16 a5/8 r/8",
      "a5/16 b5/16 c6/16 d6/16 e6/8 r/8",
      "r/8 e5/8 e5/8 f5/8",
      "d5/8 r/8 d5/q~",
      "d5/8 g5/8 d5/8 e5/8",
      "c5/q c6/8 r/8",
      "e5/q. b4/8",
      "c5/q. a4/8",
      "e5/q. b4/8",
      "c5/q. a4/8",
      "a5/q. e5/8",
      "f5/q. e5/8",
      "d5/8 c5/8 b4/8 a4/8",
      "g#4/q e5/q",
      "a4/16 b4/16 c5/16 b4/16 a4/8 r/8",
      "a4/16 b4/16 c5/16 d5/16 e5/8 r/8",
      "d5/16 e5/16 f5/16 g5/16 a5/8 r/8",
      "a5/16 b5/16 c6/16 d6/16 e6/8 r/8",
      "r/8 b4/8 b4/8 c5/8",
      "a4/q e5/q~",
      "e5/8 b4/8 b4/8 c5/8",
      "a4/16 b4/16 c5/16 b4/16 a4/8 r/8",
      "d5/16 e5/16 f5/16 g5/16 a5/8 r/8",
      "a5/16 b5/16 c6/16 b5/16 a5/8 r/8",
      "d6/16 e6/16 f6/16 g6/16 a6/8 r/8",
      "e4/16 d4/16 c4/16 b3/16 a3/8 r/8",
      "(c5 a5)/h"
    ],
    "lh": [
      "(a3 c4 e4)/q (a3 c4 e4)/q",
      "(a3 c4 e4)/q (a3 c4 e4)/q",
      "(a3 c4 e4)/q (a3 c4 e4)/q",
      "(a3 c4 e4)/q (a3 c4 e4)/q",
      "(a3 d4 f4)/q (a3 d4 f4)/q",
      "(a3 c4 e4)/q (a3 c4 e4)/q",
      "(g3 c4 e4)/q (g3 c4 e4)/q",
      "(g3 b3 f4)/q (g3 b3 f4)/q",
      "(g3 b3 f4)/q (g3 b3 f4)/q",
      "(c4 e4)/q. r/8",
      "g#3/16 a3/16 b3/16 a3/16 g#3/8 r/8",
      "a3/16 b3/16 c4/16 d4/16 e4/8 r/8",
      "g#3/16 a3/16 b3/16 a3/16 g#3/8 r/8",
      "a3/16 b3/16 c4/16 d4/16 e4/8 r/8",
      "c#4/16 d4/16 e4/16 d4/16 c#4/8 r/8",
      "d4/16 e4/16 f4/16 g4/16 a4/8 g4/8",
      "f4/8 e4/8 d4/8 d#4/8",
      "e4/8 d4/8 c4/8 b3/8",
      "(a3 c4 e4)/q (a3 c4 e4)/q",
      "(a3 c4 e4)/q (a3 c4 e4)/q",
      "(a3 d4 f4)/q (a3 d4 f4)/q",
      "(a3 c4 e4)/q (a3 c4 e4)/q",
      "(a3 d4 e4)/q (a3 d4 e4)/q",
      "(a3 c4 e4)/q (a3 c4 e4)/q",
      "(a3 d4 e4)/q (a3 d4 e4)/q",
      "(a3 c4 e4)/q (a3 c4 e4)/q",
      "(a3 d4 f4)/q (a3 d4 f4)/q",
      "(a3 c4 e4)/q (a3 c4 e4)/q",
      "(a3 d4 f4)/q (a3 d4 f4)/q",
      "e3/16 d3/16 c3/16 b2/16 a2/8 r/8",
      "(a3 e4)/h"
    ],
    "phrases": [
      [
        0,
        6
      ],
      [
        6,
        10
      ],
      [
        10,
        14
      ],
      [
        14,
        18
      ],
      [
        18,
        22
      ],
      [
        22,
        26
      ],
      [
        26,
        31
      ]
    ]
  },
  {
    "id": "burgmuller-pastorale",
    "genre": "etude",
    "title": "牧歌",
    "composer": "ブルグミュラー",
    "credit": "25の練習曲 Op.100 第3番。Mutopia Project のパブリックドメイン楽譜（Litolff版）から。くり返しは1回だけ、装飾音は省略。8分の6拍子（付点4分音符で1拍）",
    "key": "G",
    "time": "6/8",
    "tempo": 90,
    "click": 1.5,
    "rh": [
      "g4/8 b4/8 c5/8 d5/8 b4/8 e5/8",
      "d5/8 g5/8 e5/8 d5/8 b4/8 c5/8",
      "d5/q. b4/8 d5/8 e5/8",
      "d5/q. g5/8 d5/8 b4/8",
      "a4/q. c5/8 a4/8 b4/8",
      "g4/q. g4/8 b4/8 c5/8",
      "d5/q. b4/8 d5/8 e5/8",
      "d5/q. d5/8 b4/8 g5/8",
      "f#5/q. e5/8 f#5/8 e5/8",
      "d5/q. d6/q r/8",
      "a5/q. c5/8 e5/8 d5/8",
      "b4/q. d5/8 c#5/8 d5/8",
      "a5/q. c5/8 e5/8 d5/8",
      "b4/q. d5/8 e5/8 d5/8",
      "c#5/h.",
      "d5/8 eb5/8 eb5/8 eb5/8 d5/8 c5/8",
      "b4/8 c5/8 d5/8 f#5/8 e5/8 c5/8",
      "b4/q. a4/8 d5/8 d5/8",
      "d5/q. b4/8 d5/8 e5/8",
      "d5/q. g5/8 d5/8 b4/8",
      "a4/q. c5/8 a4/8 b4/8",
      "g4/q. g4/8 b4/8 c5/8",
      "d5/q. b4/8 d5/8 e5/8",
      "d5/q. c5/8 e5/8 g5/8",
      "g5/8 d5/8 b4/8 b4/q a4/8",
      "g4/q. a4/8 e4/8 f#4/8",
      "g4/q. a4/8 e4/8 f#4/8",
      "g4/8 b4/8 d5/8 g5/8 b5/8 d6/8",
      "g6/q r/h"
    ],
    "lh": [
      "r/h.",
      "r/h.",
      "(g3 b3 d4)/8 (g3 b3 d4)/8 (g3 b3 d4)/8 (g3 b3 d4)/q.",
      "(g3 b3 d4)/8 (g3 b3 d4)/8 (g3 b3 d4)/8 (g3 b3 d4)/q.",
      "(g3 c4 d4)/8 (g3 c4 d4)/8 (g3 c4 d4)/8 (g3 c4 d4)/q.",
      "(g3 b3 d4)/8 (g3 b3 d4)/8 (g3 b3 d4)/8 (g3 b3 d4)/q.",
      "(g3 b3 d4)/8 (g3 b3 d4)/8 (g3 b3 d4)/8 (g3 b3 d4)/q.",
      "(g3 b3 d4)/8 (g3 b3 d4)/8 (g3 b3 d4)/8 (g3 b3 d4)/q.",
      "a3/8 a4/8 a4/8 g4/8 a4/8 g4/8",
      "f#4/8 a4/8 f#4/8 d4/q r/8",
      "(f#3 c4)/8 d4/8 d4/8 d4/q.",
      "(g3 b3)/8 d4/8 d4/8 d4/q.",
      "(f#3 c4)/8 d4/8 d4/8 d4/q.",
      "(g3 b3)/8 d4/8 d4/8 d4/q.",
      "r/8 bb4/8 bb4/8 bb4/8 a4/8 g4/8",
      "f#4/h.",
      "g4/q. (c4 e4)/q.",
      "d4/8 g4/8 g4/8 f#4/q r/8",
      "(g3 b3 d4)/8 (g3 b3 d4)/8 (g3 b3 d4)/8 (g3 b3 d4)/q.",
      "(g3 b3 d4)/8 (g3 b3 d4)/8 (g3 b3 d4)/8 (g3 b3 d4)/q.",
      "(g3 c4 d4)/8 (g3 c4 d4)/8 (g3 c4 d4)/8 (g3 c4 d4)/q.",
      "(g3 b3 d4)/8 (g3 b3 d4)/8 (g3 b3 d4)/8 (g3 b3 d4)/q.",
      "(f3 g3 b3 d4)/8 (f3 g3 b3 d4)/8 (f3 g3 b3 d4)/8 (f3 g3 b3 d4)/q.",
      "(e3 g3 c4)/8 (e3 g3 c4)/8 (e3 g3 c4)/8 (e3 g3 c4)/q.",
      "(d3 g3 b3)/q. d3/8 d4/8 c4/8",
      "(g3 b3)/8 (g3 b3 d4)/8 (g3 b3 d4)/8 (g3 c4 d4)/q.",
      "(g3 b3 d4)/8 (g3 b3 d4)/8 (g3 b3 d4)/8 (g3 c4 d4)/q.",
      "(g3 b3 d4)/q r/8 (g3 b3 d4)/q r/8",
      "g2/q r/h"
    ],
    "phrases": [
      [
        0,
        6
      ],
      [
        6,
        10
      ],
      [
        10,
        14
      ],
      [
        14,
        18
      ],
      [
        18,
        22
      ],
      [
        22,
        26
      ],
      [
        26,
        29
      ]
    ]
  },
  {
    "id": "beyer-op101-no61",
    "genre": "beyer",
    "title": "バイエル 第61番",
    "composer": "フェルディナント・バイエル",
    "credit": "バイエル ピアノ教則本 Op.101 第61番。Edition Peters（ルータルト校訂、版番号8033）p.44のパブリックドメイン譜より。音高・音価は原譜どおり。指番号・スラー・dolce／legatoは未表示。",
    "key": "C",
    "time": "4/4",
    "tempo": 104,
    "rh": [
      "b5/q. c6/8 d6/h",
      "g5/q. a5/8 b5/h",
      "c6/q. b5/8 a5/h",
      "b5/q. a5/8 g5/h",
      "b5/q. c6/8 d6/q. b5/8",
      "g5/q. a5/8 b5/q. g5/8",
      "c6/q. b5/8 a5/q. b5/8",
      "g5/w",
      "a5/q. b5/8 c6/q. a5/8",
      "b5/q. g5/8 d6/q. b5/8",
      "a5/q. b5/8 c6/q. a5/8",
      "b5/q. g5/8 d6/h",
      "b5/q. c6/8 d6/q. b5/8",
      "g5/q. a5/8 b5/q. g5/8",
      "c6/q. b5/8 a5/q. b5/8",
      "g5/h g6/q r/q"
    ],
    "lh": [
      "g3/q d4/q b3/q d4/q",
      "g3/q d4/q b3/q d4/q",
      "g3/q d4/q c4/q d4/q",
      "g3/q d4/q b3/q d4/q",
      "g3/q d4/q b3/q d4/q",
      "g3/q d4/q b3/q d4/q",
      "g3/q d4/q c4/q d4/q",
      "g3/q d4/q b3/q d4/q",
      "g3/q d4/q c4/q d4/q",
      "g3/q d4/q b3/q d4/q",
      "g3/q d4/q c4/q d4/q",
      "g3/q d4/q b3/q d4/q",
      "g3/q d4/q b3/q d4/q",
      "g3/q d4/q b3/q d4/q",
      "g3/q d4/q c4/q d4/q",
      "b3/q d4/q g3/q r/q"
    ],
    "phrases": [
      [
        0,
        4
      ],
      [
        4,
        8
      ],
      [
        8,
        12
      ],
      [
        12,
        16
      ]
    ]
  },
  {
    "id": "jazz-blues-c",
    "genre": "jazz",
    "title": "はじめてのブルース",
    "composer": "オリジナル練習曲",
    "credit": "12小節ブルース（C7・F7・G7）。8分音符はスウィングではねて弾く。E♭・B♭がブルースらしい音",
    "key": "C",
    "time": "4/4",
    "tempo": 96,
    "swing": true,
    "rh": [
      "c4/8 e4/8 g4/8 a4/8 bb4/q a4/q",
      "g4/h. r/q",
      "c4/8 e4/8 g4/8 a4/8 bb4/q a4/q",
      "g4/q e4/q c4/h",
      "f4/8 a4/8 c5/8 d5/8 eb5/q d5/q",
      "c5/h. r/q",
      "c4/8 e4/8 g4/8 a4/8 bb4/q a4/q",
      "g4/h. r/q",
      "d5/q b4/q g4/q f4/q",
      "eb5/q c5/q a4/q f4/q",
      "e4/8 g4/8 bb4/8 g4/8 a4/q g4/q",
      "c5/w"
    ],
    "lh": [
      "c3/q g3/q a3/q g3/q",
      "c3/q g3/q a3/q g3/q",
      "c3/q g3/q a3/q g3/q",
      "c3/q g3/q a3/q g3/q",
      "f2/q c3/q d3/q c3/q",
      "f2/q c3/q d3/q c3/q",
      "c3/q g3/q a3/q g3/q",
      "c3/q g3/q a3/q g3/q",
      "g2/q d3/q e3/q d3/q",
      "f2/q c3/q d3/q c3/q",
      "c3/q g3/q a3/q g3/q",
      "c3/w"
    ],
    "phrases": [
      [
        0,
        4
      ],
      [
        4,
        8
      ],
      [
        8,
        12
      ]
    ]
  },
  {
    "id": "jazz-swing-riff",
    "genre": "jazz",
    "title": "スウィング・リフ",
    "composer": "オリジナル練習曲",
    "credit": "ヘ長調の8小節。拍の前に食い込む「シンコペーション」（タイでつながる音）と、左手は2分音符のベース",
    "key": "F",
    "time": "4/4",
    "tempo": 112,
    "swing": true,
    "rh": [
      "f4/8 a4/8 c5/8 d5/8~ d5/h",
      "r/q d5/8 c5/8 ab4/8 f4/8 r/q",
      "f4/8 a4/8 c5/8 d5/8~ d5/h",
      "r/q e5/8 d5/8 c5/8 bb4/8 g4/q"
    ],
    "lh": [
      "f2/h c3/h",
      "bb2/h f2/h",
      "f2/h a2/h",
      "c3/h g2/h"
    ],
    "phrases": [
      [
        0,
        4
      ]
    ],
    "locked": true,
    "fullPhrases": 2
  },
  {
    "id": "jazz-ragtime",
    "genre": "jazz",
    "title": "ラグタイム・ステップ",
    "composer": "オリジナル練習曲",
    "credit": "ジャズの前身ラグタイムの型。右手は16分-8分-16分のシンコペーション、左手は低音と和音を交互に弾く（はねない）",
    "key": "C",
    "time": "2/4",
    "tempo": 80,
    "rh": [
      "e5/16 g5/8 e5/16 c5/8 e5/8",
      "g5/16 a5/8 g5/16 e5/q",
      "d5/16 f5/8 d5/16 b4/8 d5/8",
      "c5/q. r/8"
    ],
    "lh": [
      "c3/8 (e3 g3)/8 g2/8 (e3 g3)/8",
      "c3/8 (e3 g3)/8 g2/8 (e3 g3)/8",
      "g2/8 (f3 b3)/8 d3/8 (f3 b3)/8",
      "c3/8 (e3 g3)/8 g2/8 (e3 g3)/8"
    ],
    "phrases": [
      [
        0,
        4
      ]
    ],
    "locked": true,
    "fullPhrases": 2
  },
  {
    "id": "jazz-minor-blues",
    "genre": "jazz",
    "title": "マイナー・ブルース",
    "composer": "オリジナル練習曲",
    "credit": "イ短調の12小節ブルース（Am・Dm・E7）。8分音符はスウィング、左手は和音をなぞるベース",
    "key": "Am",
    "time": "4/4",
    "tempo": 100,
    "swing": true,
    "rh": [
      "a4/8 c5/8 e5/8 g5/8~ g5/q e5/q",
      "d5/8 c5/8 a4/q r/h",
      "a4/8 c5/8 e5/8 g5/8~ g5/q a5/q",
      "g5/8 e5/8 c5/q r/h"
    ],
    "lh": [
      "a2/q c3/q e3/q c3/q",
      "a2/q c3/q e3/q c3/q",
      "a2/q c3/q e3/q c3/q",
      "a2/q c3/q e3/q c3/q"
    ],
    "phrases": [
      [
        0,
        4
      ]
    ],
    "locked": true,
    "fullPhrases": 3
  },
  {
    "id": "jazz-two-five-one",
    "genre": "jazz",
    "title": "ツー・ファイブ・ワン",
    "composer": "オリジナル練習曲",
    "credit": "ジャズの基本進行 Dm7→G7→Cmaj7。右手は8分音符で和音をなぞるフレーズ、左手はルートと7度だけの「シェル・ボイシング」",
    "key": "C",
    "time": "4/4",
    "tempo": 120,
    "swing": true,
    "rh": [
      "d5/8 f5/8 a5/8 c6/8 b5/8 a5/8 f5/8 d5/8",
      "b4/8 d5/8 f5/8 a5/8 ab5/8 g5/8 f5/8 d5/8",
      "e5/q. c5/8~ c5/h",
      "r/q b4/8 c5/8 e5/8 g5/8 b5/q"
    ],
    "lh": [
      "(d3 c4)/w",
      "(g2 f3)/w",
      "(c3 b3)/w",
      "(c3 b3)/w"
    ],
    "phrases": [
      [
        0,
        4
      ]
    ],
    "locked": true,
    "fullPhrases": 2
  },
  {
    "id": "hidamari-michi",
    "original": true,
    "title": "ひだまりのかえりみち",
    "composer": "はばたき塾オリジナル",
    "credit": "約5分のオリジナル・ソロピアノ。ヘ長調のやさしい旋律が、導入→主題→展開→盛り上がり→主題の回想→静かな終わりへと進む。右手は旋律、左手は分散和音。最初の区切りは無料、続きは有料版で",
    "key": "F",
    "time": "4/4",
    "tempo": 72,
    "rh": [
      "r/h a4/q c5/q",
      "f5/h e5/q c5/q",
      "d5/h. a4/q",
      "f5/h e5/q d5/q",
      "d5/h. c5/q",
      "e5/h g5/q e5/q",
      "c5/h. r/q",
      "r/h g4/q c5/q"
    ],
    "lh": [
      "f2/q c3/q a3/q c3/q",
      "f2/q c3/q a3/q c3/q",
      "d2/q a2/q f3/q a2/q",
      "d2/q a2/q f3/q a2/q",
      "bb2/q f3/q d4/q f3/q",
      "c3/q g3/q e4/q g3/q",
      "f2/q c3/q a3/q c3/q",
      "c3/q g3/q e4/q g3/q"
    ],
    "phrases": [
      [
        0,
        8
      ]
    ],
    "locked": true,
    "fullPhrases": 11
  },
  {
    "id": "tech-grace",
    "genre": "technique",
    "title": "前打音（ぜんだおん）",
    "composer": "はばたき塾オリジナル",
    "credit": "本体の音の直前に、小さな音をすばやく添える。1つ → 2つ → 両手の中で。小さな音は判定されない",
    "key": "C",
    "time": "4/4",
    "tempo": 80,
    "rh": [
      "{d5}c5/h {e5}d5/h",
      "{f5}e5/h {d5}c5/h",
      "{b4}c5/q {c5}d5/q {d5}e5/q {e5}f5/q",
      "{f5}g5/q {e5}d5/q c5/h"
    ],
    "lh": [
      "c3/w",
      "g2/h c3/h",
      "f2/w",
      "g2/h c3/h"
    ],
    "phrases": [
      [
        0,
        4
      ]
    ],
    "locked": true,
    "fullPhrases": 3
  },
  {
    "id": "tech-mordent-turn",
    "genre": "technique",
    "title": "モルデントとターン",
    "composer": "はばたき塾オリジナル",
    "credit": "モルデントは本体の音と隣の音をすばやく往復、ターンは上・本体・下・本体とくるりと回る。モルデント → ターン → 混ぜて",
    "key": "C",
    "time": "4/4",
    "tempo": 76,
    "rh": [
      "c5/h!mor e5/h",
      "d5/h!mor f5/h",
      "e5/h!mor g5/h",
      "c5/w"
    ],
    "lh": [
      "c3/w",
      "b2/h g2/h",
      "c3/w",
      "g2/h c3/h"
    ],
    "phrases": [
      [
        0,
        4
      ]
    ],
    "locked": true,
    "fullPhrases": 3
  },
  {
    "id": "tech-trill",
    "genre": "technique",
    "title": "トリル",
    "composer": "はばたき塾オリジナル",
    "credit": "本体の音と上の音を、こまかく交互に弾きつづける。短いトリル → 長いトリル → 左手のトリル。細かい音は判定されない",
    "key": "C",
    "time": "4/4",
    "tempo": 72,
    "rh": [
      "e5/q!tr d5/q c5/q!tr d5/q",
      "e5/q!tr f5/q g5/h",
      "f5/q!tr e5/q d5/q!tr c5/q",
      "c5/w"
    ],
    "lh": [
      "c3/w",
      "c3/h g2/h",
      "f2/h g2/h",
      "c3/w"
    ],
    "phrases": [
      [
        0,
        4
      ]
    ],
    "locked": true,
    "fullPhrases": 3
  },
  {
    "id": "tech-staccato-accent",
    "genre": "technique",
    "title": "スタッカートとアクセント",
    "composer": "はばたき塾オリジナル",
    "credit": "スタッカートは短く切って、アクセントは強く弾く。右手 → アクセント → 両手で弾き分け。長さと強さは判定されない",
    "key": "C",
    "time": "4/4",
    "tempo": 92,
    "rh": [
      "c5/q!st e5/q!st g5/q!st e5/q!st",
      "d5/q!st f5/q!st a5/q!st f5/q!st",
      "e5/q!st g5/q!st e5/q!st c5/q!st",
      "c5/q!st r/q r/h"
    ],
    "lh": [
      "c3/w",
      "g2/w",
      "c3/h g2/h",
      "c3/q r/q r/h"
    ],
    "phrases": [
      [
        0,
        4
      ]
    ],
    "locked": true,
    "fullPhrases": 3
  },
  {
    "id": "tech-triplet",
    "genre": "technique",
    "title": "3連符",
    "composer": "はばたき塾オリジナル",
    "credit": "1拍を3つに等分する。4分＋8分の3連 → 4分音符の3連（2拍に3つ）→ 混ぜて。スウィングのようにははねない",
    "key": "C",
    "time": "4/4",
    "tempo": 84,
    "rh": [
      "c5/q e5/8t d5/8t c5/8t g4/h",
      "d5/q f5/8t e5/8t d5/8t c5/h",
      "e5/q g5/8t f5/8t e5/8t d5/h",
      "c5/w"
    ],
    "lh": [
      "c3/w",
      "g2/w",
      "c3/w",
      "g2/h c3/h"
    ],
    "phrases": [
      [
        0,
        4
      ]
    ],
    "locked": true,
    "fullPhrases": 3
  },
  {
    "id": "tech-syncopation",
    "genre": "technique",
    "title": "シンコペーション",
    "composer": "はばたき塾オリジナル",
    "credit": "拍の裏から入って、次の拍へ音をつなぐ（タイ）。裏拍のタイ → 拍の前に入る音 → 小節をまたぐタイ",
    "key": "C",
    "time": "4/4",
    "tempo": 100,
    "rh": [
      "c5/q e5/8 g5/8~ g5/q r/q",
      "a5/q g5/8 e5/8~ e5/q r/q",
      "c5/q e5/8 g5/8~ g5/q e5/q",
      "c5/h r/h"
    ],
    "lh": [
      "c3/h g2/h",
      "f2/h c3/h",
      "c3/h g2/h",
      "c3/w"
    ],
    "phrases": [
      [
        0,
        4
      ]
    ],
    "locked": true,
    "fullPhrases": 3
  },
  {
    "id": "tech-blue-chromatic",
    "genre": "technique",
    "title": "ブルーノートと半音のアプローチ",
    "composer": "はばたき塾オリジナル",
    "credit": "ジャズらしい濁った音（E♭・G♭・B♭）と、半音下・半音上から目的の音へ近づく弾き方。8分音符ははねて弾く",
    "key": "C",
    "time": "4/4",
    "tempo": 92,
    "swing": true,
    "rh": [
      "c5/q eb5/q f5/q gb5/q",
      "g5/q bb5/q g5/h",
      "g5/q gb5/q f5/q eb5/q",
      "c5/w"
    ],
    "lh": [
      "c3/w",
      "c3/w",
      "c3/q g3/q bb3/q g3/q",
      "c3/w"
    ],
    "phrases": [
      [
        0,
        4
      ]
    ],
    "locked": true,
    "fullPhrases": 3
  },
  {
    "id": "tech-walking-bass",
    "genre": "technique",
    "title": "ウォーキングベース",
    "composer": "はばたき塾オリジナル",
    "credit": "左手が4分音符でとぎれずに歩くベース。コードの音を順に弾く → 半音で次のコードへ近づく → 組み合わせる",
    "key": "C",
    "time": "4/4",
    "tempo": 104,
    "swing": true,
    "rh": [
      "e4/w",
      "f4/w",
      "e4/w",
      "d4/w"
    ],
    "lh": [
      "c3/q e3/q g3/q e3/q",
      "f2/q a2/q c3/q a2/q",
      "c3/q e3/q g3/q e3/q",
      "g2/q b2/q d3/q g2/q"
    ],
    "phrases": [
      [
        0,
        4
      ]
    ],
    "locked": true,
    "fullPhrases": 3
  },
  {
    "id": "tech-jazz-voicing",
    "genre": "technique",
    "title": "ジャズの和音の押さえ方",
    "composer": "はばたき塾オリジナル",
    "credit": "左手は和音の「3度と7度」の2音だけでジャズらしく響く。次は、ルート（根音）をぬいた4音の和音",
    "key": "C",
    "time": "4/4",
    "tempo": 84,
    "swing": true,
    "rh": [
      "g4/h c5/h",
      "a4/h c5/h",
      "g4/h e4/h",
      "d5/h c5/h"
    ],
    "lh": [
      "(e3 bb3)/h (e3 bb3)/h",
      "(eb3 a3)/h (eb3 a3)/h",
      "(e3 bb3)/w",
      "(f3 b3)/h (e3 bb3)/h"
    ],
    "phrases": [
      [
        0,
        4
      ]
    ],
    "locked": true,
    "fullPhrases": 2
  },
  {
    "id": "etude-ornaments",
    "genre": "etude",
    "original": true,
    "title": "かざりの音のおけいこ",
    "composer": "はばたき塾オリジナル",
    "credit": "前打音・モルデント・ターン・トリルを1曲にまとめた仕上げの練習曲。小さな音は判定されない",
    "key": "C",
    "time": "4/4",
    "tempo": 88,
    "rh": [
      "{d5}e5/q g5/q {a5}g5/q e5/q",
      "{e5}d5/q f5/q d5/h!mor",
      "{c5}d5/q e5/q {g5}a5/q g5/q",
      "e5/h!turn c5/h"
    ],
    "lh": [
      "c3/h g3/h",
      "g2/h d3/h",
      "a2/h e3/h",
      "f2/h c3/h"
    ],
    "phrases": [
      [
        0,
        4
      ]
    ],
    "locked": true,
    "fullPhrases": 3
  },
  {
    "id": "etude-staccato-accent",
    "genre": "etude",
    "original": true,
    "title": "みじかく、つよく",
    "composer": "はばたき塾オリジナル",
    "credit": "スタッカートとアクセントを両手で弾き分ける仕上げの練習曲。短く切る音と、強く出す音のコントラストを楽しむ",
    "key": "C",
    "time": "4/4",
    "tempo": 112,
    "rh": [
      "c5/8!st e5/8!st g5/8!st e5/8!st c5/q!ac e5/q",
      "g5/q!ac g5/q!st g5/q!st g5/q!ac",
      "a5/8!st f5/8!st d5/8!st f5/8!st a5/q!ac f5/q",
      "e5/q!st d5/q!st c5/h!ac"
    ],
    "lh": [
      "c3/q!ac g3/q!st e3/q!st g3/q!st",
      "c3/q!ac g3/q!st c4/q!st g3/q!st",
      "d3/q!ac a3/q!st f3/q!st a3/q!st",
      "g2/q!ac d3/q!st g2/h"
    ],
    "phrases": [
      [
        0,
        4
      ]
    ],
    "locked": true,
    "fullPhrases": 3
  },
  {
    "id": "jazz-rhythm-etude",
    "genre": "jazz",
    "original": true,
    "title": "ミッドナイト・スウィング",
    "composer": "はばたき塾オリジナル",
    "credit": "3連符・シンコペーション・ブルーノートを使ったジャズのリズムの練習曲。8分音符ははねて弾き、3連符ははねずに3等分する",
    "key": "C",
    "time": "4/4",
    "tempo": 100,
    "swing": true,
    "rh": [
      "c5/q eb5/8t f5/8t gb5/8t g5/q bb5/q",
      "g5/8 f5/8 eb5/8 c5/8~ c5/h",
      "r/8 c5/8 eb5/q g5/8 bb5/8~ bb5/q",
      "g5/qt f5/qt eb5/qt c5/h"
    ],
    "lh": [
      "c3/q g3/q bb3/q g3/q",
      "c3/q g3/q bb3/q g3/q",
      "c3/q g3/q bb3/q g3/q",
      "c3/h r/h"
    ],
    "phrases": [
      [
        0,
        4
      ]
    ],
    "locked": true,
    "fullPhrases": 3
  },
  {
    "id": "jazz-left-hand-etude",
    "genre": "jazz",
    "original": true,
    "title": "あるく左手",
    "composer": "はばたき塾オリジナル",
    "credit": "左手のウォーキングベースと、3度と7度の和音を組み合わせたジャズの左手の練習曲（ii-V-I のくり返し）。8分音符ははねて弾く",
    "key": "C",
    "time": "4/4",
    "tempo": 100,
    "swing": true,
    "rh": [
      "a4/h f5/h",
      "d5/h b4/h",
      "e5/h c5/h",
      "e5/h c#5/h"
    ],
    "lh": [
      "d2/q f2/q a2/q c3/q",
      "g2/q b2/q d3/q f3/q",
      "c3/q e3/q g3/q c#3/q",
      "a2/q c#3/q e3/q g3/q"
    ],
    "phrases": [
      [
        0,
        4
      ]
    ],
    "locked": true,
    "fullPhrases": 3
  },
  {
    "id": "yozora-tegami",
    "original": true,
    "title": "よぞらのてがみ",
    "composer": "はばたき塾オリジナル",
    "credit": "約4分のオリジナル・ソロピアノ。懐かしく温かい旋律に、前打音・モルデント・ターン・トリル・3連符・スタッカート・重音・ジャズの和音・半音階・オクターブ・2対3のリズム・左手の旋律をつめこんだ、テクニックの総仕上げ。最初の区切りは無料、続きは有料版で",
    "key": "G",
    "time": "4/4",
    "tempo": 76,
    "roomy": true,
    "rh": [
      "r/q {f#5}g5/q d5/q b4/q",
      "b5/q. a5/8 g5/h",
      "r/q {d#5}e5/q b4/q g4/q",
      "f#5/q. e5/8 d5/h!mor",
      "r/q {f#5}g5/q d5/q b4/q",
      "c6/q. b5/8 g5/q eb5/q",
      "d5/h!turn g5/q b5/q",
      "a5/h. r/q"
    ],
    "lh": [
      "g2/q d3/q b3/h",
      "e2/q b2/q g3/h",
      "c3/q g3/q e4/h",
      "d3/q a3/q f#4/h",
      "b2/q g3/q d4/h",
      "c3/q g3/q eb4/h",
      "d3/q g3/q b3/h",
      "d3/q a3/q c4/h"
    ],
    "phrases": [
      [
        0,
        8
      ]
    ],
    "locked": true,
    "fullPhrases": 9
  }
];
