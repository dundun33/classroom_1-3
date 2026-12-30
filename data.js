/* ===== ここだけ毎回貼り替える ===== */
/* updateISO  : New判定・相対日付の基準日 (YYYY-MM-DD)        */
/* updateTime : 更新した時刻 (HH:MM)。曜日は自動で付きます      */
/* timetable  : 週の時間割（PDFから3組のみ抽出）。週次で差し替え */
/* items      : 各行のデータ。Claudeが返す塊をそのまま貼る     */

window.CLASSROOM_DATA = {
  fetchCheckedISO: "2026-12-01",
  fetchCheckedTime: "17:01",
  updateISO: "2026-12-30",
  updateTime: "15:20",
  timetable: {
  "label": "12/7(月)〜12/12(土)・音楽会",
  "days": [
    {
      "n": "月",
      "md": "12/7",
      "iso": "2026-12-07"
    },
    {
      "n": "火",
      "md": "12/8",
      "iso": "2026-12-08"
    },
    {
      "n": "水",
      "md": "12/9",
      "iso": "2026-12-09"
    },
    {
      "n": "木",
      "md": "12/10",
      "iso": "2026-12-10"
    },
    {
      "n": "金",
      "md": "12/11",
      "iso": "2026-12-11"
    },
    {
      "n": "土",
      "md": "12/12",
      "iso": "2026-12-12"
    }
  ],
  "rows": [
    [
      {
        "s": "学活",
        "t": "担任",
        "r": "HR",
        "rs": 3
      },
      {
        "s": "Vn",
        "r": "南ホール"
      },
      {
        "s": "合唱",
        "r": "大ホール",
        "rs": 2
      },
      {
        "s": "国",
        "t": "鈴木",
        "r": "HR",
        "mk": "ノート提出",
        "ref": "japanese-notebooks-dec4"
      },
      {
        "s": "保健",
        "t": "石井",
        "r": "HR"
      },
      {
        "s": "音楽会",
        "rs": 6,
        "ref": "schedule-dec7"
      }
    ],
    [
      null,
      {
        "s": "数",
        "t": "森本",
        "r": "HR"
      },
      null,
      {
        "s": "理",
        "t": "松本",
        "r": "HR",
        "mk": "三角定規2枚",
        "ref": "science-dec3"
      },
      {
        "s": "家／学",
        "t": "菊池／担任",
        "r": "HR"
      },
      null
    ],
    [
      null,
      {
        "s": "並び方",
        "r": "第1体育館",
        "rs": 2
      },
      {
        "s": "英",
        "t": "コリンズ",
        "r": "HR"
      },
      {
        "s": "Vn",
        "r": "南ホール"
      },
      {
        "s": "合唱",
        "r": "大ホール",
        "rs": 2
      },
      null
    ],
    [
      {
        "s": "国",
        "t": "秋山・秦野",
        "r": "HR"
      },
      null,
      {
        "s": "Vn",
        "r": "南ホール"
      },
      {
        "s": "理",
        "t": "大越",
        "r": "HR"
      },
      null,
      null
    ],
    [
      {
        "s": "英",
        "t": "本木",
        "r": "HR"
      },
      {
        "s": "合唱",
        "r": "大ホール",
        "rs": 2
      },
      {
        "s": "学活",
        "t": "担任",
        "r": "HR"
      },
      {
        "s": "美",
        "t": "芝",
        "r": "HR"
      },
      {
        "s": "4時間授業",
        "rs": 2
      },
      null
    ],
    [
      {
        "s": "体",
        "t": "新谷",
        "r": "2体"
      },
      null,
      {
        "s": "自治の会"
      },
      {
        "s": "社／社",
        "t": "馬場／宮崎",
        "r": "HR"
      },
      null,
      null
    ]
  ]
},
  basketball: {
  "start": "2026-09-01",
  "end": "2027-01-29",
  "events": {
    "2026-09-07": {
      "kind": "off",
      "title": "休校・登校禁止",
      "time": "",
      "place": "",
      "detail": "大雨のため家庭学習。月間表の練習予定より9/7の学校連絡を優先。",
      "source": "保護者メール 9/7"
    },
    "2026-09-09": {
      "kind": "practice",
      "title": "練習",
      "time": "時間記載なし",
      "place": "第3体育館",
      "detail": "",
      "source": "月間予定表「2026年9-10月.pdf」"
    },
    "2026-09-11": {
      "kind": "practice",
      "title": "練習",
      "time": "時間記載なし",
      "place": "第3体育館",
      "detail": "",
      "source": "月間予定表「2026年9-10月.pdf」"
    },
    "2026-09-14": {
      "kind": "practice",
      "title": "練習",
      "time": "時間記載なし",
      "place": "第2体育館",
      "detail": "",
      "source": "月間予定表「2026年9-10月.pdf」"
    },
    "2026-09-18": {
      "kind": "practice",
      "title": "練習",
      "time": "時間記載なし",
      "place": "第3体育館",
      "detail": "",
      "source": "月間予定表「2026年9-10月.pdf」"
    },
    "2026-09-25": {
      "kind": "practice",
      "title": "練習",
      "time": "時間記載なし",
      "place": "第3体育館",
      "detail": "",
      "source": "月間予定表「2026年9-10月.pdf」"
    },
    "2026-09-28": {
      "kind": "practice",
      "title": "練習",
      "time": "時間記載なし",
      "place": "第2体育館",
      "detail": "",
      "source": "月間予定表「2026年9-10月.pdf」"
    },
    "2026-09-30": {
      "kind": "practice",
      "title": "練習",
      "time": "時間記載なし",
      "place": "第3体育館",
      "detail": "",
      "source": "月間予定表「2026年9-10月.pdf」"
    },
    "2026-10-02": {
      "kind": "practice",
      "title": "練習",
      "time": "",
      "place": "第3体育館",
      "detail": "",
      "source": "月間予定表「2026年10-11月.pdf」（10/1配信）"
    },
    "2026-10-05": {
      "kind": "practice",
      "title": "練習",
      "time": "",
      "place": "第2体育館",
      "detail": "",
      "source": "月間予定表「2026年10-11月.pdf」（10/1配信）"
    },
    "2026-10-07": {
      "kind": "practice",
      "title": "練習",
      "time": "",
      "place": "第3体育館",
      "detail": "",
      "source": "月間予定表「2026年10-11月.pdf」（10/1配信）"
    },
    "2026-10-16": {
      "kind": "off",
      "title": "学校閉鎖・部活動なし",
      "time": "",
      "place": "",
      "detail": "学校閉鎖のため登校・通常練習なし。健康な生徒も外出を避け家庭学習。学校からの10/15連絡を月間予定より優先。",
      "source": "10/15 保護者メール「学校閉鎖のお知らせ」"
    },
    "2026-10-19": {
      "kind": "practice",
      "title": "練習予定",
      "time": "",
      "place": "第2体育館",
      "detail": "月間予定表では第2体育館で練習予定。10/18 18:20の学校連絡で10/19の通常登校が確定。部活動の追加変更連絡はなし。",
      "source": "月間予定表＋10/18保護者メール"
    },
    "2026-09-12": {
      "kind": "match",
      "title": "練習試合",
      "time": "12:00 準備",
      "place": "本校・第3体育館",
      "detail": "麻生中・田島中との練習試合。原則1・3年生。昼食は11:30〜12:00に3年1組で。早く来すぎないこと。",
      "source": "月間予定表 ＋ バスケ投稿 9/10"
    },
    "2026-09-13": {
      "kind": "uncertain",
      "title": "私学大会？",
      "time": "",
      "place": "場所未定",
      "detail": "月間表は「私学大会？」と記載。開催・参加・時間は未確定。",
      "source": "月間予定表「2026年9-10月.pdf」"
    },
    "2026-09-16": {
      "kind": "uncertain",
      "title": "練習なし？",
      "time": "",
      "place": "第3体育館",
      "detail": "月間表は「3年目白で学ぶ1日／練習なし？」と記載。1年生の練習有無も確定できません。",
      "source": "月間予定表「2026年9-10月.pdf」"
    },
    "2026-09-19": {
      "kind": "off",
      "title": "総体・1年生は不参加",
      "time": "",
      "place": "",
      "detail": "川崎市総体1回戦。1年生は「ようこそ先輩」があるため参加できないとの9/10投稿。",
      "source": "バスケ投稿 9/10"
    },
    "2026-09-20": {
      "kind": "match",
      "title": "総体2回戦（勝ち進んだ場合）",
      "time": "7:30 集合",
      "place": "本校正門 → 南菅中",
      "detail": "1回戦に勝った場合。徒歩で移動、8:45試合開始、12:00頃解散予定。月間表の「私学大会？」は未確定。",
      "source": "月間予定表 ＋ バスケ投稿 9/10"
    },
    "2026-09-21": {
      "kind": "uncertain",
      "title": "私学大会（条件付き）",
      "time": "",
      "place": "場所未定",
      "detail": "8/30に勝った場合、この日に試合の可能性大と記載。出場確定情報は未確認。",
      "source": "月間予定表「2026年9-10月.pdf」"
    },
    "2026-09-23": {
      "kind": "morning",
      "title": "午前練習",
      "time": "8:30〜12:00",
      "place": "第2・3体育館",
      "detail": "インフルエンザ流行中のため、風邪症状がある場合は無理をしない。欠席時は連絡する。",
      "source": "月間予定表・Classroom 9/20"
    },
    "2026-09-26": {
      "kind": "practice",
      "title": "TO講習会・午後練習",
      "time": "10:45講習／12:15練習開始",
      "place": "講習：3年1組（201）／練習：体育館",
      "detail": "TO講習会は希望者対象。11:30〜12:00昼食、12:00〜12:15体育館準備。講習不参加者も12:15から練習開始。",
      "source": "バスケClassroom 9/25"
    },
    "2026-09-27": {
      "kind": "uncertain",
      "title": "総体準決勝・決勝",
      "time": "",
      "place": "",
      "detail": "負けた場合はオフ。大会の会場・集合時刻は記載なし。",
      "source": "月間予定表「2026年9-10月.pdf」"
    },
    "2026-10-04": {
      "kind": "match",
      "title": "北地区シード決め大会",
      "time": "7:35集合／12:30頃解散",
      "place": "はるひ野駅 → はるひ野中",
      "detail": "1・2年生対象。8:50菅戦、2〜3試合。10:50 TO（試合運営担当）。リバーシブル持参、保護者観戦なし。 10/2追記：体調不良の場合は無理をして参加しない。",
      "source": "バスケ投稿 10/2"
    },
    "2026-10-08": {
      "kind": "practice",
      "title": "十月祭準備",
      "time": "8:30集合",
      "place": "控室：理科A",
      "detail": "9:05練習（第3体育館右）、12:40係の会、13:00午後練習。15:00解散、希望者16:30まで自主練。17:00最終下校。",
      "source": "10/7 バスケ部の動き・10/8 修正版タイムスケジュール"
    },
    "2026-10-09": {
      "kind": "practice",
      "title": "十月祭準備・前夜祭",
      "time": "8:30集合",
      "place": "控室：理科A",
      "detail": "8:40練習開始（第3体育館左）、11:30昼食、12:15自主練、14:00練習終了、14:30前夜祭、16:30最終下校。",
      "source": "10/7 バスケ部の動き・10/8 修正版タイムスケジュール"
    },
    "2026-10-10": {
      "kind": "match",
      "title": "十月祭1日目",
      "time": "7:55集合／9:45〜12:15",
      "place": "控室：理科A",
      "detail": "8:10集合写真。1年Aコート10:00・10:15（各7分）、TO担当あり。12:30昼食、16:00再集合、16:30最終下校。",
      "source": "10/7 バスケ部の動き・10/8 修正版タイムスケジュール"
    },
    "2026-10-11": {
      "kind": "match",
      "title": "十月祭2日目",
      "time": "8:40集合／13:00〜15:30",
      "place": "控室：理科A",
      "detail": "11:45昼食、12:15第一体育館アップ。1年B13:00（6分）・A13:35サレジアン戦（8分）。15:30片付け、16:20伝達・時間差下校。",
      "source": "10/7 バスケ部の動き・10/8 修正版タイムスケジュール"
    },
    "2026-10-12": {
      "kind": "school",
      "title": "十月祭片付け",
      "time": "9:50まで自主練可",
      "place": "体育館・HR",
      "detail": "朝の荷物は体育館へ。11:25昼食（HR）、12:10学活・終礼、13:30最終下校。全体朝礼・後夜祭の10:15表記は要確認。",
      "source": "10/7 バスケ部の動き・10/8 修正版タイムスケジュール"
    },
    "2026-10-13": {
      "kind": "uncertain",
      "title": "振替休日・午後練習？",
      "time": "予定 13:00〜16:00",
      "place": "",
      "detail": "参加人数を確認して相談後に実施を決定。",
      "source": "月間予定表「2026年10-11月.pdf」（10/1配信）"
    },
    "2026-10-14": {
      "kind": "school",
      "title": "振替休日",
      "time": "",
      "place": "",
      "detail": "",
      "source": "月間予定表「2026年10-11月.pdf」（10/1配信）"
    },
    "2026-10-17": {
      "kind": "off",
      "title": "学校閉鎖・部活動なし",
      "time": "",
      "place": "",
      "detail": "学校閉鎖のため登校・通常練習なし。健康な生徒も外出を避け家庭学習。学校からの10/15連絡を月間予定より優先。",
      "source": "10/15 バスケ投稿：17日の活動中止を明示"
    },
    "2026-10-20": {
      "kind": "school",
      "title": "テスト1週間前",
      "time": "",
      "place": "",
      "detail": "練習については記載なし。",
      "source": "月間予定表「2026年9-10月.pdf」"
    },
    "2026-10-21": {
      "kind": "practice",
      "title": "承諾書提出者は練習",
      "time": "",
      "place": "",
      "detail": "承諾書を提出した人が対象。",
      "source": "月間予定表「2026年10-11月.pdf」（10/1配信）"
    },
    "2026-10-23": {
      "kind": "practice",
      "title": "承諾書提出者は練習",
      "time": "",
      "place": "",
      "detail": "承諾書を提出した人が対象。",
      "source": "月間予定表「2026年10-11月.pdf」（10/1配信）"
    },
    "2026-10-24": {
      "kind": "match",
      "title": "新人大会1回戦：川中島中に敗戦",
      "time": "9:40集合／14:40頃解散",
      "place": "武蔵中原駅改札 → 宮内中",
      "detail": "10/24の結果連絡：川中島中に敗戦（原文のスコア表記は53-25）。 9:40 JR南武線・武蔵中原駅改札前集合。宮内中まで徒歩12分、9:55到着・アップ開始。 11:25 川中島中戦（日本女子は白）。12:45 TOは勝敗に関係なく担当。14:40頃解散予定。 保護者観戦可。8分×4Q制。 テスト前のため承諾書提出者のみ参加。テスト勉強道具を持参。 昼食時間はないため、試合前後に各自の判断で軽食をとる。",
      "source": "バスケ投稿 10/24（結果）"
    },
    "2026-10-25": {
      "kind": "off",
      "title": "新人大会2回戦：出場なし",
      "time": "",
      "place": "",
      "detail": "10/24の結果連絡で1回戦敗退が判明したため、2回戦の出場予定を取り下げ。 当初の集合・対戦予定は無効。別の活動予定は発表されていない。",
      "source": "バスケ投稿 10/24（1回戦敗戦）"
    },
    "2026-10-27": {
      "kind": "school",
      "title": "通常授業（中間テストは10/28〜30）",
      "time": "",
      "place": "",
      "detail": "10/26週の時間割に従い、中間テストの旧表示を更新。部活動の実施について新しい記載なし。",
      "source": "10/23配信「10月26日～」時間割"
    },
    "2026-10-28": {
      "kind": "school",
      "title": "中間テスト",
      "time": "",
      "place": "",
      "detail": "練習については記載なし。",
      "source": "月間予定表「2026年9-10月.pdf」"
    },
    "2026-10-29": {
      "kind": "school",
      "title": "中間テスト",
      "time": "",
      "place": "",
      "detail": "練習については記載なし。",
      "source": "月間予定表「2026年9-10月.pdf」"
    },
    "2026-10-30": {
      "kind": "off",
      "title": "練習中止（会議は確認待ち）",
      "time": "",
      "place": "",
      "detail": "もみじ祭内覧等で体育館が使えないため練習なし。10/24告知のミーティングの扱いは未発表。",
      "source": "バスケ投稿 10/28（練習中止）・10/24（会議予定）"
    },
    "2026-10-15": {
      "kind": "off",
      "title": "学校閉鎖・部活動なし",
      "time": "",
      "place": "",
      "detail": "学校閉鎖のため登校・通常練習なし。健康な生徒も外出を避け家庭学習。学校からの10/15連絡を月間予定より優先。",
      "source": "10/15 保護者メール「学校閉鎖のお知らせ」"
    },
    "2026-11-02": {
      "kind": "practice",
      "title": "練習",
      "time": "",
      "place": "第2体育館",
      "detail": "",
      "source": "11〜12月予定表（10/30配信）"
    },
    "2026-11-04": {
      "kind": "practice",
      "title": "練習",
      "time": "",
      "place": "第3体育館",
      "detail": "",
      "source": "11〜12月予定表（10/30配信）"
    },
    "2026-11-06": {
      "kind": "practice",
      "title": "練習",
      "time": "",
      "place": "第3体育館",
      "detail": "",
      "source": "11〜12月予定表（10/30配信）"
    },
    "2026-11-09": {
      "kind": "practice",
      "title": "練習",
      "time": "",
      "place": "第2体育館",
      "detail": "",
      "source": "11〜12月予定表（10/30配信）"
    },
    "2026-11-11": {
      "kind": "practice",
      "title": "練習",
      "time": "",
      "place": "第3体育館",
      "detail": "",
      "source": "11〜12月予定表（10/30配信）"
    },
    "2026-11-13": {
      "kind": "practice",
      "title": "練習",
      "time": "",
      "place": "第3体育館",
      "detail": "",
      "source": "11〜12月予定表（10/30配信）"
    },
    "2026-11-16": {
      "kind": "practice",
      "title": "練習",
      "time": "",
      "place": "第2体育館",
      "detail": "",
      "source": "11〜12月予定表（10/30配信）"
    },
    "2026-11-20": {
      "kind": "practice",
      "title": "練習",
      "time": "",
      "place": "第3体育館",
      "detail": "",
      "source": "11〜12月予定表（10/30配信）"
    },
    "2026-11-03": {
      "kind": "morning",
      "title": "新チーム会議・午前練習",
      "time": "8:30〜12:00",
      "place": "第3体育館",
      "detail": "通常通り第3体育館で準備、8:30に教室へ移動して方針発表。教室名未発表。午後自主練可。",
      "source": "11/2新チーム会議連絡・11〜12月予定表"
    },
    "2026-11-08": {
      "kind": "uncertain",
      "title": "午前練習試合（未定）",
      "time": "8:30〜12:00",
      "place": "第2・3体育館",
      "detail": "午後自主練は未確定。対戦相手未発表。",
      "source": "11〜12月予定表（10/30配信）"
    },
    "2026-11-14": {
      "kind": "morning",
      "title": "午前練習",
      "time": "8:30〜12:00",
      "place": "第2体育館",
      "detail": "入試体験会AM。旧予定の午後練習から変更。",
      "source": "11〜12月予定表（10/30配信）"
    },
    "2026-11-18": {
      "kind": "school",
      "title": "1・2年家庭学習日",
      "time": "",
      "place": "",
      "detail": "",
      "source": "11〜12月予定表（10/30配信）"
    },
    "2026-11-21": {
      "kind": "practice",
      "title": "午後練習",
      "time": "時間記載なし",
      "place": "第3体育館",
      "detail": "11/19のバスケClassroom連絡で午後練習として確定。",
      "source": "バスケClassroom 11/19"
    },
    "2026-11-23": {
      "kind": "school",
      "title": "勤労感謝の日",
      "time": "",
      "place": "",
      "detail": "",
      "source": "11〜12月予定表（10/30配信）"
    },
    "2026-11-24": {
      "kind": "school",
      "title": "テスト1週間前",
      "time": "",
      "place": "",
      "detail": "",
      "source": "11〜12月予定表（10/30配信）"
    },
    "2026-12-01": {
      "kind": "school",
      "title": "期末テスト",
      "time": "",
      "place": "",
      "detail": "",
      "source": "11〜12月予定表（10/30配信）"
    },
    "2026-12-02": {
      "kind": "school",
      "title": "期末テスト",
      "time": "",
      "place": "",
      "detail": "",
      "source": "11〜12月予定表（10/30配信）"
    },
    "2026-12-03": {
      "kind": "school",
      "title": "期末テスト",
      "time": "",
      "place": "",
      "detail": "",
      "source": "11〜12月予定表（10/30配信）"
    },
    "2026-12-04": {
      "kind": "practice",
      "title": "期末テスト／午後練習",
      "time": "昼食後、揃い次第開始〜16:00",
      "place": "第3体育館",
      "detail": "昼食持参。冬休みの活動参加表を配布。欠席者もプリントを受け取る。",
      "source": "12〜1月予定表（12/3配信）"
    },
    "2026-12-05": {
      "kind": "morning",
      "title": "午前練習／午後入試体験会",
      "time": "8:30〜12:00",
      "place": "第3体育館",
      "detail": "午後は入試体験会。",
      "source": "12〜1月予定表（12/3配信）"
    },
    "2026-12-07": {
      "kind": "practice",
      "title": "練習",
      "time": "",
      "place": "第2体育館",
      "detail": "",
      "source": "11〜12月予定表（10/30配信）"
    },
    "2026-12-09": {
      "kind": "practice",
      "title": "自治の会／練習",
      "time": "",
      "place": "第3体育館",
      "detail": "",
      "source": "11〜12月予定表（10/30配信）"
    },
    "2026-12-11": {
      "kind": "school",
      "title": "練習なし",
      "time": "",
      "place": "",
      "detail": "",
      "source": "12〜1月予定表（12/3配信）"
    },
    "2026-12-12": {
      "kind": "school",
      "title": "音楽会",
      "time": "13:00開演（12:30開場、16:00頃終演予定）",
      "place": "西生田成瀬講堂",
      "detail": "保護者は各家庭2名以内。11:45以降に来校。",
      "source": "保護者向けメール（11/10配信）"
    },
    "2026-12-14": {
      "kind": "school",
      "title": "家庭学習日",
      "time": "",
      "place": "",
      "detail": "",
      "source": "11〜12月予定表（10/30配信）"
    },
    "2026-12-15": {
      "kind": "school",
      "title": "家庭学習日",
      "time": "",
      "place": "",
      "detail": "",
      "source": "11〜12月予定表（10/30配信）"
    },
    "2026-12-16": {
      "kind": "morning",
      "title": "面接／午前練習",
      "time": "8:30〜12:00",
      "place": "第3体育館",
      "detail": "",
      "source": "12〜1月予定表（12/3配信）"
    },
    "2026-12-17": {
      "kind": "school",
      "title": "面接",
      "time": "",
      "place": "",
      "detail": "",
      "source": "11〜12月予定表（10/30配信）"
    },
    "2026-12-18": {
      "kind": "school",
      "title": "終業式・講演会",
      "time": "講演会 9:30〜11:00",
      "place": "大ホール",
      "detail": "生徒の最終下校は12:30予定。",
      "source": "保護者向けメール（12/17配信）"
    },
    "2026-12-19": {
      "kind": "morning",
      "title": "午前練習",
      "time": "8:30〜12:00",
      "place": "第3体育館",
      "detail": "",
      "source": "12〜1月予定表（12/3配信）"
    },
    "2026-12-21": {
      "kind": "school",
      "title": "スキー教室・練習なし",
      "time": "",
      "place": "",
      "detail": "",
      "source": "11〜12月予定表（10/30配信）"
    },
    "2026-12-22": {
      "kind": "school",
      "title": "スキー教室・練習なし",
      "time": "",
      "place": "",
      "detail": "",
      "source": "11〜12月予定表（10/30配信）"
    },
    "2026-12-23": {
      "kind": "school",
      "title": "スキー教室・練習なし",
      "time": "",
      "place": "",
      "detail": "",
      "source": "11〜12月予定表（10/30配信）"
    },
    "2026-12-24": {
      "kind": "school",
      "title": "スキー教室・練習なし",
      "time": "",
      "place": "",
      "detail": "",
      "source": "11〜12月予定表（10/30配信）"
    },
    "2026-12-25": {
      "kind": "practice",
      "title": "終日練習",
      "time": "9:30〜16:00",
      "place": "第3体育館",
      "detail": "9:30練習開始。",
      "source": "12〜1月予定表（12/3配信）"
    },
    "2026-12-28": {
      "kind": "practice",
      "title": "終日練習",
      "time": "9:30〜16:00",
      "place": "第3体育館全面",
      "detail": "正門は9:00以降に開くため、9:30開始に変更。午前はバレー部と合同、午後はバスケ部のみ。",
      "source": "バスケ連絡（12/25配信）"
    },
    "2026-12-29": {
      "kind": "practice",
      "title": "終日練習",
      "time": "9:30〜16:00",
      "place": "第3体育館全面",
      "detail": "正門は9:00以降に開く。",
      "source": "12〜1月予定表（12/3配信）"
    },
    "2027-01-04": {
      "kind": "practice",
      "title": "終日練習",
      "time": "8:30〜16:00",
      "place": "第3体育館",
      "detail": "",
      "source": "12〜1月予定表（12/3配信）"
    },
    "2027-01-05": {
      "kind": "practice",
      "title": "終日練習",
      "time": "8:30〜16:00",
      "place": "第2・第3体育館",
      "detail": "",
      "source": "12〜1月予定表（12/3配信）"
    },
    "2027-01-06": {
      "kind": "practice",
      "title": "午後練習",
      "time": "12:00〜16:00",
      "place": "第3体育館",
      "detail": "",
      "source": "12〜1月予定表（12/3配信）"
    },
    "2027-01-07": {
      "kind": "morning",
      "title": "午前練習",
      "time": "8:30〜12:00",
      "place": "第3体育館",
      "detail": "",
      "source": "12〜1月予定表（12/3配信）"
    },
    "2027-01-09": {"kind": "practice", "title": "午後練習", "time": "13:00〜16:00", "place": "第3体育館", "detail": "", "source": "12〜1月予定表（12/3配信）"},
    "2027-01-13": {"kind": "practice", "title": "練習", "time": "", "place": "第3体育館", "detail": "", "source": "12〜1月予定表（12/3配信）"},
    "2027-01-15": {"kind": "practice", "title": "練習", "time": "", "place": "第3体育館", "detail": "2年自治選挙", "source": "12〜1月予定表（12/3配信）"},
    "2027-01-16": {"kind": "morning", "title": "午前練習", "time": "8:30〜12:00", "place": "第3体育館", "detail": "3年能楽鑑賞会", "source": "12〜1月予定表（12/3配信）"},
    "2027-01-18": {"kind": "practice", "title": "練習", "time": "", "place": "第2体育館", "detail": "", "source": "12〜1月予定表（12/3配信）"},
    "2027-01-20": {"kind": "practice", "title": "練習", "time": "", "place": "第3体育館", "detail": "", "source": "12〜1月予定表（12/3配信）"},
    "2027-01-23": {"kind": "morning", "title": "午前練習", "time": "8:30〜12:00", "place": "第3体育館", "detail": "午後自主練は未確定", "source": "12〜1月予定表（12/3配信）"},
    "2027-01-25": {"kind": "practice", "title": "練習", "time": "", "place": "第2体育館", "detail": "", "source": "12〜1月予定表（12/3配信）"},
    "2027-01-27": {"kind": "practice", "title": "練習", "time": "", "place": "第3体育館", "detail": "", "source": "12〜1月予定表（12/3配信）"}
  }
},
  items: [
    { id:'basket-dec28-change', cat:'no', subject:'部活', thread:'バスケ', poster:'山本昂宏', posted:'12/25', title:'12/28バスケ練習開始時刻の変更', date:'2026-12-28', dateLabel:'12/28(月) 9:30開始', details:['正門が9:00まで開かないため、開始を9:30に変更。爪を切って参加。'], url:'https://classroom.google.com/c/MzI3NTczNzQyMTQy/p/ODk0NDk3MDI3MzU3' },
    { id:'affiliated-schools-site-dec21', cat:'no', subject:'学校', thread:'', poster:'保護者向けメール', posted:'12/21', mail:true, title:'附属校園サイトのリニューアル', details:['附属校園サイトをリニューアルし、新たに公開。学校生活や教育活動、各種お知らせを掲載。','<a href="https://edu.jwu.ac.jp/ijas/" target="_blank" rel="noopener">日本女子大学 附属校園サイト ↗</a>'] },
    { id:'snow-travel-dec21', cat:'no', subject:'学校', thread:'', poster:'保護者向けメール', posted:'12/20', mail:true, title:'降雪時の登校に注意', date:'2026-12-21', dateLabel:'12/21(月) 朝', details:['積雪による交通機関の乱れや足元の凍結・滑りに注意。クラブ活動などで登校する際は十分に気をつける。'], },
    { id:'loilo-winter-math5-10-dec30', cat:'hw', subject:'数学', thread:'数学', poster:'ロイロノート', title:'冬休みの宿題No.5〜10', date:'2026-12-30', dateLabel:'12/30(水) 20:00 提出', details:['ロイロ提出箱で募集中。合格期限は1/13(水)20:00。'], url:'https://loilonote.app/_/13601994?tab=submissionBox', hasLink:true },
    { id:'lecture-reflection-jan8', cat:'hw', subject:'学校', thread:'82回生', poster:'山本昂宏', posted:'12/18', title:'講演会の感想用紙', date:'2027-01-08', dateLabel:'1/8(金) 始業式に回収', details:['感想は忘れないうちに早めに書く。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAzODc2NzUyODQ0' },
    { id:'health-handbook-jan8-dec18', cat:'hw', subject:'保健', thread:'82回生', poster:'西田早苗', posted:'12/18', title:'健康手帳の記入・提出', date:'2027-01-08', dateLabel:'1/8(金) 始業式に提出', details:['配布された健康手帳について必要事項を確認・記入・捺印し、担任に提出。始業式に提出できない場合は保健室へ直接提出。','3学期の身体測定は集団ではなく個別に実施。昼休みや放課後などに保健室前で測定し、記録用紙を保健室へ提出。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAzNzc5NjgzNzYw' },
    { id:'mail-study-winter-dec18', cat:'no', subject:'学校', thread:'', poster:'保護者向けメール', posted:'12/18', mail:true, optional:true, title:'スタディコモンズ冬の学習イベント（保護者向け）', date:'2027-01-08', dateLabel:'冬休み・希望者', details:['学力推移調査の対策イベントと通常の自習室を開室。利用する日時を事前に保護者へ伝えてから登校する。','日時や申込方法はClassroomの冬休みイベント案内を参照。'] },
    { id:'eiken-online-account-dec18', cat:'no', subject:'英語', thread:'82回生', poster:'斉当かおり', posted:'12/18', optional:true, title:'英検対策オンライン英会話：受講開始', date:'2026-12-18', dateLabel:'12/18(金)から予約・受講可', details:['申込・入金済みでアカウントカードが届いていない場合は、本日中に担任または英語科へ申し出る。','授業用とは異なる今回配布のアカウントを使用。ログイン情報は公開せず、入力間違いに注意。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/OTAzODc5NDYyODI0/details', hasLink:true },
    { id:'library-dec18', cat:'no', subject:'学校', thread:'82回生', poster:'久保文香', posted:'12/18', title:'図書室：冬休み前の貸出', date:'2026-12-18', dateLabel:'12/18(金) 最終下校の10分前まで', details:['冬休み中は閉室。必要な本は今日借りる。担任が紹介した本の展示も今日まで。','本を借りた人にはクリスマス限定しおりを1枚配布。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk0NDEzODUzMTI5' },
    { id:'botchan-distribution-dec18', cat:'no', subject:'国語', thread:'82回生', poster:'鈴木秀一', posted:'12/18', title:'終礼当番：「坊っちゃん」の配布', date:'2026-12-18', dateLabel:'12/18(金) 終礼', details:['終礼当番は国語研究室前から本を持って行き、配布する。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAzODc1NzQ4NTk1' },
    { id:'koubo-winter-2026', cat:'no', subject:'学校', thread:'82回生', poster:'國澤恒久', posted:'12/16', optional:true, title:'冬休みに挑戦できるコンテスト紹介', dateLabel:'冬休み・希望者', details:['公募ガイドの冬休み特別号で、各種コンテストの情報を紹介。応募条件や締切は各募集要項を確認。','<a href="https://koubo.jp/lp/student-2026winter" target="_blank" rel="noopener">冬休み特別号 ↗</a>'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODk0MzU5NTM5MzI5/details', hasLink:true },
    { id:'study-commons-winter-jan2027', cat:'no', subject:'学校', thread:'82回生', poster:'國澤恒久', posted:'12/16', optional:true, title:'冬休み Study Commons 学力推移調査対策', date:'2027-01-08', dateLabel:'1/6(水)・7(木)・8(金)・希望者', details:['開室は1/6・7が9:00〜15:00、1/8が12:30〜15:30。通常の自習室も利用可。利用日時は事前に保護者へ伝える。','中1数学の模擬テストは1/6・7の9:15〜10:35、1/8は13:00〜14:20。3日間同じ問題、各回定員30名、申込は各回前日まで。場所は4階オープンスペース、筆記用具持参。','英語・国語の対策プリント配布やメンターへの質問対応あり。申込QRコードなど詳細は添付資料を確認。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/OTAzNjM1MDE0MzUw/details', hasLink:true },
    { id:'term2-interview-final-dec15', cat:'no', subject:'学校', thread:'1-3 HR', poster:'宮崎可奈子', posted:'12/15', title:'2学期末の生徒面接・最終確認', details:['先日配信した面接日時を確認し、成績のお知らせのコメント、音楽会の感想、紙で出していない人は2学期のまとめを用意。','図書室・控室（401教室）を利用可。該当する再試・補習の日時と持ち物を確認。'], url:'https://classroom.google.com/c/ODY2NzQwMjIwMDQ3/p/ODk0MzI5MzU2MTYy' },
    { id:'pool-makeup-dec17', cat:'no', subject:'保健体育', thread:'1-3 HR', poster:'宮崎可奈子', posted:'12/15', title:'プール補習の最終機会', date:'2026-12-17', dateLabel:'12/17(木)・未参加者', details:['まだプールの補習に参加していない人の最終機会。時間・持ち物は学校の案内を確認。'], url:'https://classroom.google.com/c/ODY2NzQwMjIwMDQ3/p/ODk0MzI5MzU2MTYy' },
    { id:'winter-club-schedule-2026', cat:'no', subject:'部活', thread:'82回生', poster:'斉当かおり', posted:'12/15', title:'年末年始 クラブ活動日程表', date:'2027-01-08', dateLabel:'12/19〜1/8', details:['各クラブの活動日・時間・場所は添付PDFを確認。バスケの掲載日程は既存の予定表と一致。','PDFには1/6 9:00〜12:00、301教室で生活部部長会の記載あり。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/OTAzNTAyMDQ0NDk2/details', hasLink:true },
    { id:'life-heads-meeting-jan6', cat:'no', subject:'学校', thread:'82回生', poster:'斉当かおり', posted:'12/15', title:'生活部部長会', date:'2027-01-06', dateLabel:'1/6(水) 9:00〜12:00', details:['301教室。年末年始クラブ活動日程表に記載。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/OTAzNTAyMDQ0NDk2/details', hasLink:true },
    { id:'korea-exchange-dec17', cat:'no', subject:'学校', thread:'82回生', poster:'本木綾子', posted:'12/14', optional:true, title:'韓国・慶熙女子中学校とのオンライン交流会', date:'2026-12-17', dateLabel:'12/17(木) 14:00〜・希望者', details:['学年不問、募集約10名。クリスマスやお正月、文化や日常生活などについて交流。','自宅から参加可能。校内で参加する場合は理科室を利用。','<a href="https://forms.gle/tx4RQUnPSro5E4mg7" target="_blank" rel="noopener">参加フォーム ↗</a>'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAzMzI5NDkyNTky' },
    { id:'loilo-english-winter-11', cat:'hw', subject:'英語', thread:'英語', poster:'ロイロノート', title:'新中問11章 p.116〜125・スライド5枚', date:'2027-01-08', dateLabel:'1/8(金) 8:40 提出', details:['ロイロ提出箱で募集中。'], url:'https://loilonote.app/_/13602003?tab=submissionBox', hasLink:true },
    { id:'loilo-english-winter-12', cat:'hw', subject:'英語', thread:'英語', poster:'ロイロノート', title:'新中問12章 p.126〜133・スライド4枚', date:'2027-01-08', dateLabel:'1/8(金) 8:40 提出', details:['ロイロ提出箱で募集中。'], url:'https://loilonote.app/_/13602003?tab=submissionBox', hasLink:true },
    { id:'loilo-english-winter-extra1', cat:'hw', subject:'英語', thread:'英語', poster:'ロイロノート', title:'新中問補講① p.174〜179・スライド3枚', date:'2027-01-08', dateLabel:'1/8(金) 8:40 提出', details:['ロイロ提出箱で募集中。'], url:'https://loilonote.app/_/13602003?tab=submissionBox', hasLink:true },
    { id:'term2-summary-dec13', cat:'hw', subject:'学校', thread:'1-3 HR', poster:'宮崎可奈子', posted:'12/12', title:'「2学期のまとめ」未提出者の提出', date:'2026-12-13', dateLabel:'12/13(日) 15:00まで', details:['未提出の場合はロイロノートで提出。紙で提出済みなら不要。','提出できない場合の学校への持参日は、原文の日付と曜日が一致しないため要確認。'], url:'https://classroom.google.com/c/ODY2NzQwMjIwMDQ3/p/OTAzMjUzMTE5Nzc2' },
    { id:'term2-interview-dec12', cat:'no', subject:'学校', thread:'1-3 HR', poster:'宮崎可奈子', posted:'12/12', title:'2学期末生徒面接の日程変更', details:['面接日程を組み直し。申し出がなかった人も日付をまたいで変更されている場合あり。','都合が悪い場合はClassroomのコメントまたはロイロのカードで連絡。'], url:'https://classroom.google.com/c/ODY2NzQwMjIwMDQ3/p/OTAzMjUzMTE5Nzc2' },
    { id:'mail-QCCGZ69uLD', cat:'hw', subject:'学校', thread:'', poster:'保護者向けメール', posted:'12/12', mail:true, title:'期末テスト成績のお知らせ：保護者欄の記入と提出', dateLabel:'生徒面接の日に提出', details:['配布されたお知らせの保護者記入欄に、話し合ったことや学習のアドバイスなどを記入し、生徒面接の日に提出。'], mailPageUrl:'https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/QCCGZ69uLD' },
    { id:'science2-retest-dec16', cat:'no', subject:'理科', thread:'82回生', poster:'大越佳子', posted:'12/11', title:'理科2分野：再試・補習', date:'2026-12-16', dateLabel:'12/16(水) 15:00〜16:00・16点以下', details:['理科Bで実施。筆記用具、テスト範囲のプリント・ノート、理科便覧を持参。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk0MjAwMzk1NjA0' },
    { id:'kanji-apply-dec14', cat:'no', subject:'国語', thread:'82回生', poster:'鈴木秀一', posted:'12/11', optional:true, title:'漢検申込期限の延長', date:'2026-12-14', dateLabel:'12/14(月) 23:59まで・希望者', details:['中断後に申込受付が再開。12/14から15日に日付が変わるまでに申込手続きを完了。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAzMTA5MzAyMTA3' },
    { id:'farewell-committee-dec18', cat:'no', subject:'学校', thread:'82回生', poster:'菊池菜々世', posted:'12/18', title:'送別会行事委員の会', date:'2026-12-18', dateLabel:'12/18(金) 終礼後', details:['終礼後、荷物とiPadを持って303に集合。2年生の選挙管理委員会が終わり次第開始。','12/11の案内では昼食不要。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk0MzkwMjA5Mzcy' },
    { id:'life-committee-dec11', cat:'no', subject:'学校', thread:'82回生', poster:'西出春菜', posted:'12/11', title:'生活部部長：Classroomの連絡確認', dateLabel:'各クラス生活部部長', details:['生活部のClassroomに掲載された2件のお知らせを確認。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAzMDk3OTc0NDA3' },
    { id:'music-committee-dec11', cat:'no', subject:'音楽', thread:'82回生', poster:'阿佐美優子', posted:'12/11', title:'音楽会行事委員：プリント配布と説明', date:'2026-12-11', dateLabel:'12/11(金) 終礼', details:['音楽会についてのプリントを配布・説明。進行表と委員会資料を見ながらクラスに伝達。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk0MjAyMTQzNzQw' },
    { id:'book-battle-winter-dec10', cat:'hw', subject:'国語', thread:'82回生', poster:'西出春菜', posted:'12/10', title:'ビブリオバトル：おすすめ本の準備', date:'2027-01-08', dateLabel:'1/8(金) 始業式 8:50まで', details:['冬休みにおすすめ本を選び、表紙とお気に入り場面の写真を撮る。','始業式の朝8:50までにロイロへ提出。説明カードはロイロ資料箱。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAyNjE2NjM2MDY2' },
    { id:'kanji-makeup-dec11', cat:'no', subject:'国語', thread:'82回生', poster:'鈴木秀一', posted:'12/10', title:'漢字豆テストの追テスト', date:'2026-12-11', dateLabel:'12/11(金) 終礼後すぐ・未受験者', details:['401教室（1-1）で追テスト。12/11の新しい連絡により場所を更新。未受験者と該当回の表は終礼で発表。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAzMTA3MTcyMjY2' },
    { id:'mail-QCA8NlyEA4', cat:'no', subject:'学校', thread:'', poster:'保護者向けメール', posted:'12/10', mail:true, title:'学園ニュースVol.295発行', dateLabel:'当面の間', details:['十月祭などの学園祭、一貫教育、附属中学校社会科研究クラブなどを紹介。読者アンケートも実施。'], mailUrl:'https://www3.jwu.ac.jp/fc/public/gakuen_news/295/', mailPageUrl:'https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/QCA8NlyEA4' },
    { id:'math-retest-dec10', cat:'no', subject:'数学', thread:'数学', poster:'森本奈央', posted:'12/8', title:'数学期末テスト：再試と休み明けテスト', date:'2026-12-10', dateLabel:'12/10(木)・再試対象者', details:['比例反比例22点以下：8:10から数メ（1〜3組）。平面図形45点以下：12:40から数メ。遅刻厳禁。','やり直し答案は12/9 20:00までにロイロ提出。不合格者は追加の再試あり。','全員の休み明けテストは1/12予定。'], url:'https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/p/ODk0MDY4MzE4NzA5' },
    { id:'math-winter-homework-dec8', cat:'hw', subject:'数学', thread:'数学', poster:'森本奈央', posted:'12/8', title:'数学：冬休みの宿題 No.1〜10', dateLabel:'冬休み', details:['No.1〜8とNo.9〜10の問題・解答を配信。提出日は資料本文に記載なし。'], url:'https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/OTAxODQ3NzMxODM2/details' },
    { id:'pe-health-dec9', cat:'no', subject:'体育', thread:'82回生', poster:'石井靖子', posted:'12/9', title:'今週の石井先生の体育は保健', date:'2026-12-11', dateLabel:'今週の授業', details:['iPadを持参。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAyNzg4ODAwODUx' },
    { id:'council-hall-dec9', cat:'no', subject:'学校', thread:'82回生', poster:'山本昂宏', posted:'12/9', title:'1年四部部長：代表委員会', date:'2026-12-09', dateLabel:'12/9(水) 15:35', details:['北ホールで開催。部長が難しい場合は副部長が参加。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAyODA1MDg2Nzkw' },
    { id:'garden-committee-dec9', cat:'no', subject:'学校', thread:'82回生', poster:'阿佐美優子', posted:'12/9', title:'生活部園芸係：鉢植え回収', date:'2026-12-09', dateLabel:'12/9(水) 自治の会', details:['鉢植えと鉢皿を回収。鉢皿は洗ってから持参。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAyODAyODY4MDE3' },
    { id:'isa-briefing-dec16', cat:'no', subject:'学校', thread:'82回生', poster:'本木綾子', posted:'12/8', optional:true, title:'ISA春休み海外研修説明会', date:'2026-12-16', dateLabel:'12/16(水) 13:00〜14:00・希望者', details:['図書室前の生徒ラウンジ。保護者も参加可、予約不要・出入り自由。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODI2OTY2MjM0ODQw' },
    { id:'cebu-study-2027', cat:'no', subject:'学校', thread:'82回生', poster:'國澤恒久', posted:'12/8', optional:true, title:'春休みセブ島語学研修（学外企画）', date:'2027-03-30', dateLabel:'3/23〜30・申込2/1まで', details:['2027年3/23〜30の8日間。対象は2026年度中1〜高2、申込は12/10〜2/1。','旅行代金345,000円、WEG申請費用・燃油サーチャージ等は別途。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODk0MDg5NzcxNTY2/details' },
    { id:'mail-QC8FHoj7Im', cat:'no', subject:'行事', thread:'', poster:'保護者向けメール', posted:'12/8', mail:true, optional:true, title:'里山保全活動のお知らせ（再送）', date:'2027-01-17', dateLabel:'1/17(日)・申込12/20まで', details:['西生田キャンパスの里山保全活動。参加申込は12/20締切。終了後に焼き芋を用意。'], mailUrl:'https://object-storage.c3j1.conoha.io/v1/AUTH_adf35b4d7a594dd89ae73ed67cfc1169/jwu-j-net/QC8FHoYvib', mailPageUrl:'https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/QC8FHoj7Im' },
    { id:'english-winter-dec8', cat:'hw', subject:'英語', thread:'英語', poster:'本木綾子', posted:'12/8', title:'英語：冬休み宿題と休み明けテスト', date:'2027-01-08', dateLabel:'1/8(金) 始業式 8:40まで', details:['新中問11章・12章・補講①。動詞活用を覚える（3学期にテスト）。','休み明けテストは新中問の宿題範囲から、最初の英語の授業内に実施。学力推移調査もあり。'], url:'https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/p/OTAyNjM5NzYwMzk1', hasLink:true },
    { id:'lost-property-dec9', cat:'no', subject:'学校', thread:'82回生', poster:'西出春菜', posted:'12/9', title:'落とし物の展示・確認', date:'2026-12-18', dateLabel:'12/18(金) 朝まで', details:['生徒玄関に展示。貴重品は校務センターで確認。残ったものは終業式の大掃除で処分。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAyODIzODcwNzYy' },
    { id:'oc-key-dec9', cat:'no', subject:'英語', thread:'英語', poster:'Matthew Collins', posted:'12/9', title:'OCテストの解答を確認', dateLabel:'当面の間', details:['解答を確認し、質問があれば先生に尋ねる。'], url:'https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/p/OTAyODAwNTUxNDIz', hasLink:true },
    { id:'library-committee-dec9', cat:'no', subject:'学校', thread:'82回生', poster:'久保文香', posted:'12/8', title:'図書委員：自治の会の持ち物', date:'2026-12-09', dateLabel:'12/9(水) 自治の会', details:['生徒手帳とマニュアルを持参。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk0MDgzNjMwNTY4' },
    { id:'winter-volunteer-rehearsal-dec8', cat:'no', subject:'学校', thread:'82回生', poster:'菊池菜々世', posted:'12/8', title:'ウインターボランティア：打ち合わせ・リハーサル', date:'2026-12-08', dateLabel:'12/8(火) 15:30・参加者', details:['自治会室で打ち合わせとリハーサル。手紙を渡すため必ず参加。参加できない場合は昼休みにプリントを受け取る。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAyNjA3NzIxMjcw' },
    { id:'mail-QC89kpxDeg', cat:'no', subject:'学校', thread:'', poster:'保護者向けメール', posted:'12/8', mail:true, optional:true, title:'保護連2月研修会：親子の会話についての講演', date:'2027-02-02', dateLabel:'2/2(火) 14:00・申込12/21正午まで', details:['森吉弘先生による親子の会話をテーマにした講演会。2/2 14:00から私学会館4階講堂、入場無料。','希望者は学校が一括申込。保護者向けメール添付の学校申込フォームから12/21正午までに申し込む。'], mailUrl:'https://object-storage.c3j1.conoha.io/v1/AUTH_adf35b4d7a594dd89ae73ed67cfc1169/jwu-j-net/QC89koRLZc', mailPageUrl:'https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/QC89kpxDeg' },
    { id:'community-cleaning-dec8', cat:'no', subject:'学校', thread:'82回生', poster:'山本昂宏', posted:'12/19', optional:true, title:'【中止】寺尾台地域清掃ボランティア', date:'2026-12-20', dateLabel:'12/20(日)・雨天中止', details:['雨天のため中止。次回は1月を予定。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk0NDQxNTc2NzY5' },
    { id:'health-news-dec7', cat:'no', subject:'保健', thread:'82回生', poster:'西田早苗', posted:'12/7', title:'保健だよりNo.5：健康手帳の確認', date:'2027-01-08', dateLabel:'始業式に提出', details:['健康手帳は終業式までに返却。連絡先や保健調査、健康診断結果などを確認し、必要な受診・測定を行う。','保護者の確認印を受け、始業式に担任へ提出。健康づくりプロジェクトや栄養についても掲載。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODkzOTA4OTc0Mzg1/details' },
    { id:'english-irregular-term3-dec7', cat:'no', subject:'英語', thread:'英語', poster:'本木綾子', posted:'12/7', title:'3学期の不規則動詞活用テスト', dateLabel:'冬休みの学習', details:['新中問の最終ページにある不規則動詞の活用を冬休み中に覚える。'], url:'https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/m/OTAyMjIzMTA5NDc0/details' },
    { id:'finance-sorting-dec9', cat:'no', subject:'学校', thread:'82回生', poster:'松本珠希', posted:'12/7', title:'経理部：回収品の仕分け', date:'2026-12-09', dateLabel:'12/9(水) 自治の会・担当係', details:['各クラスのインクカートリッジ・ベルマーク・コンタクトレンズケースを理科Aへ持参し、係ごとに仕分け。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAyNDQ0MzUzMTE2' },
    { id:'council-dec9-dec7', cat:'no', subject:'学校', thread:'82回生', poster:'山本昂宏', posted:'12/7', title:'生徒会総務：自治の会と地域清掃', date:'2026-12-09', dateLabel:'12/9(水) 自治の会', details:['各クラス全校委員は夢ノートを回収して自治の会へ持参。','1年生の四部部長は代表委員会に出席。難しい場合は副部長が出席。','地域自治会と行う清掃活動は希望者を募集。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAyNDQwMzAzNzI3' },
    { id:'bouquet-return-dec7', cat:'no', subject:'学校', thread:'82回生', poster:'河本恵理子', posted:'12/7', title:'学芸部：Bouquetの返却', date:'2026-12-07', dateLabel:'12/7(月)中・学芸部', details:['掲示された夏休み課題「Bouquet」の各クラス分を外し、国語科教員へ返却。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkzOTgxMzAzMzc1' },
    { id:'volunteer-hook-dec7', cat:'no', subject:'学校', thread:'82回生', poster:'菊池菜々世', posted:'12/7', title:'景品づくり：かぎ針の確認', dateLabel:'参加者・当面の間', details:['景品づくり後にかぎ針が数本見当たらないため、誤って持ち帰った人は菊池先生に届ける。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk0MDU1MTc1ODg2' },
    { id:'mail-QC3ICwZ4AM', cat:'no', subject:'学校', thread:'', poster:'保護者向けメール', posted:'12/4', mail:true, optional:true, title:'十月祭の行事写真：インターネット販売', date:'2027-01-12', dateLabel:'12/4(金)〜1/12(火)・希望者', details:['写真業者のサイトで十月祭のスナップ写真を販売。登録済みの方は既存アカウントを利用。','購入は自身の子どもが写っている写真に限り、SNS等での二次利用は不可。','自宅へ郵送、送料は各家庭負担。購入方法と学年別の認証キーは保護者向けメールの添付資料を確認。'], mailPageUrl:'https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/QC3ICwZ4AM' },
    { id:'schedule-dec7', cat:'no', subject:'時間割', thread:'82回生', poster:'松本珠希', posted:'12/4', title:'12/7〜12/12の時間割【3組】', date:'2026-12-12', dateLabel:'12/7(月)〜12/12(土)', details:['音楽会に向けて火・水・金に合唱練習、火曜3・4時間目は並び方。土曜は音楽会。','1時間目が音楽の授業の日は8:45教室朝礼。朝食をしっかりとり、昼食も普段より多めに。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/OTAxNjkwMjQ5NTg2/details' },
    { id:'japanese-notebooks-dec4', cat:'hw', subject:'国語', thread:'82回生', poster:'鈴木秀一', posted:'12/4', title:'漢字ノート・スピーチノートの提出', dateLabel:'テスト返しの日', details:['漢字ノートとスピーチノートをテスト返しの日に回収。日付は連絡本文に明記なし。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAyMjA4NzgzNjgy' },
    { id:'art-extra-dec7', cat:'no', subject:'美術', thread:'82回生', poster:'芝咲耶子', posted:'12/4', title:'美術：朝・昼の補習', date:'2026-12-10', dateLabel:'12/7(月)〜12/10(木) 朝・昼', details:['朝・昼に補習可。今学期中にアキーラの彩色に入れるよう進める。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAyMjA0NzQyNzcz' },
    { id:'sogaku-audition-jan27-dec4', cat:'no', subject:'音楽', thread:'82回生', poster:'矢沢まどか', posted:'12/4', optional:true, title:'式典の奏楽オーディション：12/18まで応募', date:'2027-01-27', dateLabel:'応募12/18(金)まで・審査1/27(水)昼休み', details:['始業式・終業式などの奏者を募集。クラシック音楽で5分以内程度の曲が望ましい。','1/27昼休みに声楽器楽室でオーディション。ロイロのヴァイオリン資料箱の案内を参考に音楽科へ応募。','演奏者全員の学年・クラス・番号・氏名、作曲者と作品名、編成、演奏時間を知らせる。詳細は後日配信。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODYxNjU5NTczNjI2' },
    { id:'menu-project-dec5', cat:'no', subject:'学校', thread:'82回生', poster:'遠山弥生', posted:'12/4', optional:true, title:'メニュー開発プロジェクト第1回講座', date:'2026-12-05', dateLabel:'12/5(土) 13:00〜16:00・参加者', details:['サクラボで開催。iPadと筆記用具を持参。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkzOTQ2MTM1NTM4' },
    { id:'music-committee-dec4', cat:'no', subject:'音楽', thread:'82回生', poster:'阿佐美優子', posted:'12/4', title:'音楽会行事委員：練習と並び方の伝達', date:'2026-12-04', dateLabel:'12/4(金) 終礼', details:['音楽会行事委員は、来週の音楽会練習と並び方を終礼で伝達。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAyMDQxNTAwMDY3' },
    { id:'kanji-dec3', cat:'no', subject:'国語', thread:'82回生', poster:'鈴木秀一', posted:'12/3', optional:true, title:'漢検申込再開：12/11までに申込・入金', date:'2026-12-11', dateLabel:'12/11(金)まで・希望者', details:['団体受検者マイページが再開。申込と受検料の支払いを12/11までに行う。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkzOTc5Mjg5MDIy' },
    { id:'mail-QC3GYFSNUr', cat:'no', subject:'国語', thread:'', poster:'保護者向けメール', posted:'12/3', mail:true, optional:true, title:'漢検の申込み再開について', date:'2026-12-11', dateLabel:'12/11(金)まで・希望者', details:['申込サービスが再開。未申込者は12/11までに申込・受検料の納入を行う。','協会から決済情報の漏洩はなかったとの案内。'], mailPageUrl:'https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/QC3GYFSNUr' },
    { id:'science-dec3', cat:'no', subject:'理科1分野', thread:'82回生', poster:'松本珠希', posted:'12/3', title:'理科1：未提出プリントとテスト返却', date:'2026-12-04', dateLabel:'12/4(金) 20:00まで・未提出者', details:['ロイロで提出する授業プリントの未提出分は12/4 20:00まで。期限後は未提出扱い。','テスト返しは理科D。1・3・5組は三角定規2枚を持参。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAyMDI5NjQzOTE0' },
    { id:'supporters-brief-dec4', cat:'no', subject:'学校', thread:'82回生', poster:'馬場友紀', posted:'12/3', optional:true, title:'入試体験会サポーター説明', date:'2026-12-04', dateLabel:'12/4(金) 終礼清掃後すぐ', details:['12/5入試体験会の広報サポーターは理科Cに集合。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAyMDI1OTE3NjYy' },
    { id:'winter-volunteer-dec4', cat:'no', subject:'学校', thread:'82回生', poster:'菊池菜々世', posted:'12/3', optional:true, title:'ウィンターボランティアの景品づくり', date:'2026-12-04', dateLabel:'12/4(金) 終礼清掃後・参加者', details:['昼食を持参して201に集合。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkzOTM5MDE5OTg5' },
    { id:'eiken-envelope-dec3', cat:'no', subject:'英語', thread:'82回生', poster:'中尾有子', posted:'12/3', optional:true, title:'英検申込封筒の返却', dateLabel:'受検者・試験終了まで', details:['領収印付きの申込封筒を返却。試験終了まで保管。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAyMDIyMjkyNzY3' },
    { id:'japanese-double-dec2', cat:'no', subject:'国語', thread:'82回生', poster:'西出春菜', posted:'12/2', title:'国語ダブル：200字意見文の注意点', dateLabel:'試験勉強', details:['200字意見文の注意点をまとめた資料を資料箱に掲載。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAxODU0NjczNzU0' },
    { id:'basket-dec3', cat:'no', subject:'部活', thread:'バスケ', poster:'山本昂宏', posted:'12/3', title:'バスケ：12/4練習と冬休み参加表', date:'2026-12-04', dateLabel:'12/4(金) 終礼清掃・昼食後', details:['昼食後、揃い次第練習開始。','冬休みの活動参加表を配布。練習を欠席する場合もプリントを受け取る。'], url:'https://classroom.google.com/c/MzI3NTczNzQyMTQy/p/OTAyMDQzMDg3NDcy' },
    { id:'basket-dec-jan-dec3', cat:'no', subject:'部活', thread:'バスケ', poster:'山本昂宏', posted:'12/3', title:'バスケ：12月〜1月練習日程表', date:'2027-01-31', dateLabel:'12月〜1月', details:['12/5は午前練習、12/11は練習なし。12/25・29は9:30開始。','1/6は12:00〜16:00、1/7は8:30〜12:00。1/23午後の自主練は未確定。'], url:'https://classroom.google.com/c/MzI3NTczNzQyMTQy/m/OTAyMDQxMzg2NTc0/details' },
    { id:'violin-practical-makeup-dec2', cat:'no', subject:'音楽', thread:'82回生', poster:'矢沢まどか', posted:'12/1', title:'バイオリン実技テスト未受験者', date:'2026-12-02', dateLabel:'12/2(水) 終礼後すぐ・1〜3組の未受験者', details:['声楽器楽室で受験。学年によって試験終了時間が異なるため、待ち時間は練習して待つ。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkzODY3Mjk3NDYx' },
    { id:'eiken-level-check-dec1', cat:'no', subject:'英語', thread:'82回生', poster:'中尾有子', posted:'12/1', optional:true, title:'英語検定申込者：受験級の確認', dateLabel:'申込者・至急確認', details:['クラスボックスにある申込名列表で自分の級を確認。間違いがあれば至急英語科教員に申し出る。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkzODY4MjcxODgx' },
    { id:'geography-asia24-final-nov30', cat:'no', subject:'地理', thread:'地理', poster:'宮崎可奈子', posted:'11/30', title:'地理：期末テスト範囲と復習資料', dateLabel:'期末テスト準備', details:['アジア州のプリントNo.24までが試験範囲。おさらい問題だけでなく、プリントとスライドも確認する。','平野先生の北アメリカ州も忘れずに復習。No.24とおさらい問題のPDFを掲載。'], url:'https://classroom.google.com/c/ODY1MzU4MzYwMzcx/m/OTAxMzI5MzI2MjAz/details' },
    { id:'kanji-application-recovery-nov30', cat:'no', subject:'国語', thread:'82回生', poster:'鈴木秀一', posted:'11/30', optional:true, title:'漢検申込：サイト復旧後に申込可能', dateLabel:'希望者・復旧後', details:['11/27夜、協会サイトへの不正アクセスの影響で申込できない状況が発生。12/3にサービス再開の案内があり、申込・入金期限は12/11。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODgzNzA3NTY1OTgz' },
    { id:'study-commons-dec2026', cat:'no', subject:'学校', thread:'82回生', poster:'國澤恒久', posted:'11/30', optional:true, title:'Study Commons 12月予定', date:'2026-12-19', dateLabel:'12月の開室予定', details:['冬時間の通常開講は15:30〜18:30。12/1〜3は12:30〜15:30（12/1は中学生15:00まで）。','12/11・14・15は中学生利用なし。12/16〜18は12:30〜18:30で中学生は16:00まで。12/19は11:00〜14:00（12/3修正）。冬休みの開室は1月の始業式前を予定。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODkzOTc3OTU5ODEw/details' },
    { id:'jitsugyobu-dec2026', cat:'no', subject:'学校', thread:'82回生', poster:'宮地潤子', posted:'11/30', title:'中高実業部：12月営業予定', date:'2026-12-31', dateLabel:'12月の営業予定', details:['12/2・4・7・9・11・14・16・18は8:30〜13:30。12/5は中学説明会に出店。','通学靴の取扱いあり。サイズ交換等は事前連絡し、購入時の状態でレシートを添え7営業日以内に持参。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODkzODIwMDU4MTk4/details' },
    { id:'english-unit10-answer-nov30', cat:'no', subject:'英語', thread:'英語', poster:'本木綾子', posted:'11/30', title:'Unit 10 Test 解答', dateLabel:'学習資料', details:['解答PDFを掲載。'], url:'https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/m/ODkzODU3Mzc0Mzc1/details' },
    { id:'math-plane2-deadline-dec2', cat:'hw', subject:'数学', thread:'数学', poster:'山口朋子', posted:'12/1', title:'平面図形（2）の合格締切', date:'2026-12-02', dateLabel:'12/2(水)まで', details:['未完了の人は12/2朝のうちに数研の棚へ提出。放課後は手渡しのみ。'], url:'https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/p/ODkzOTA4ODkyOTMx' },
    { id:'kanji-test8-return-nov30', cat:'no', subject:'国語', thread:'82回生', poster:'鈴木秀一', posted:'11/28', title:'漢字テスト⑧の返却・解答', date:'2026-11-30', dateLabel:'11/30(月) 終礼', details:['終礼で返却。解答はロイロノートの各クラス専用資料箱に掲載。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAxNDE2NzA0OTA5' },
    { id:'mail-QBRFcKSEQG', cat:'no', subject:'学校', thread:'', poster:'保護者向けメール', posted:'11/27', mail:true, title:'中高一体化・一貫化：FAQ更新', dateLabel:'学校からの案内', details:['アンケートを踏まえてFAQを更新。土曜日の登校に関し、月2回程度の土曜休校日を設けると回答。','文化祭について、生徒との対話・検討状況と開催日程案をFAQに掲載。閲覧用パスワードは別メールで案内。'], mailPageUrl:'https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/QBRFcKSEQG' },
    { id:'schedule-nov30-dec4', cat:'no', subject:'時間割', thread:'82回生', poster:'松本珠希', posted:'11/27', title:'11/30〜12/4の時間割【3組】', date:'2026-12-04', dateLabel:'11/30(月)〜12/4(金)', details:['11/30は体育・数学・社会・国語・社会・英語。12/1〜4は期末テスト。','元の週間表には木・金の日付に誤記があるため、曜日と期末試験日程に照合して表示。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODkzNzk2MjU0MDYw/details' },
    { id:'geography-asia21-23-nov27', cat:'hw', subject:'地理', thread:'地理', poster:'宮崎可奈子', posted:'11/27', title:'アジア州No.22：未提出者はロイロ提出', dateLabel:'週末の前半・未提出者', details:['No.22「自然環境」の未提出者は週末の前半にロイロへ提出。No.21〜23のプリントとおさらい問題も配信。'], url:'https://classroom.google.com/c/ODY1MzU4MzYwMzcx/m/ODkzODA5NTU2NTU5/details' },
    { id:'home-economics-nov27', cat:'no', subject:'家庭科', thread:'82回生', poster:'菊池菜々世', posted:'11/27', title:'家庭科：裁縫道具と自由課題', dateLabel:'当面の間', details:['裁縫道具と刺しゅうキットは冬休みまで使わないため持ち帰り可。自由課題のレポート用紙は被服室BのクラスBOX上。','被服室Bで風呂敷と余り布の落とし物。心当たりのある人はクラスBOX上を確認。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODgzNjgyNzE5Njg1' },
    { id:'supporters-dec5-nov27', cat:'no', subject:'学校', thread:'82回生', poster:'馬場友紀', posted:'11/27', optional:true, title:'12/5入試体験会サポーター募集', date:'2026-11-27', dateLabel:'11/27(金) 17:00締切・希望者', details:['受付・教室や控室・相談コーナーを担当。集合は早い係で12:00頃、解散は遅い係で16:30頃の予定。申込者には後日説明会。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkzODA3ODgxMDU0' },
    { id:'mail-QBQFYL6q0P', cat:'no', subject:'学校', thread:'', poster:'保護者向けメール', posted:'11/27', mail:true, optional:true, title:'生徒会総務主催講演会へのお誘い', date:'2026-12-18', dateLabel:'12/18(金) 9:30〜11:00', details:['終業式後、大ホールで竹内將人氏による講演会。保護者も参加可能。','9:30開始、9:35講演・質疑応答、10:50終わりの言葉。保護者は保護者証を持参し、ホワイエから直接入場。12/17の再送によると、生徒の最終下校は12:30予定。'], mailUrl:'https://object-storage.c3j1.conoha.io/v1/AUTH_adf35b4d7a594dd89ae73ed67cfc1169/jwu-j-net/QBQFYLHgqt', mailPageUrl:'https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/QBQFYL6q0P' },
    { id:'science1-answer-correction-nov27', cat:'no', subject:'理科1分野', thread:'82回生', poster:'松本珠希', posted:'11/27', title:'理科1：No.11模範解答を訂正', dateLabel:'期末テスト準備', details:['資料箱のNo.11模範解答でアンモニアを発生させる薬品の誤りを修正。授業で板書したNo.18〜22も資料箱に掲載。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAxMzI1MzA2MzQy' },
    { id:'math-plane-deadline-nov27', cat:'hw', subject:'数学', thread:'82回生', poster:'森本奈央', posted:'11/27', title:'平面図形（1）の合格締切', date:'2026-11-27', dateLabel:'11/27(金) 終礼・清掃後', details:['未合格者は402に来て取り組み、直接見せる。昨日締切の抜粋No.6・7を未提出の人も402へ。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAxMzM5NDgwMDM2' },
    { id:'japanese-suzuki-final-nov27', cat:'no', subject:'国語', thread:'82回生', poster:'鈴木秀一', posted:'11/27', title:'国語（鈴木）期末テスト範囲', date:'2026-12-01', dateLabel:'12/1(火) 期末テスト', details:['銀河鉄道の夜は「六、銀河ステーション」から最後まで。「言葉」をもつ鳥、シジュウカラは授業・プリントを復習。','百人一首19〜24、漢字ステップ19〜力だめし4（p.92〜118）。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAxMzI0NDY4NTQz' },
    { id:'student-lecture-sheet-nov27', cat:'no', subject:'学校', thread:'82回生', poster:'山本昂宏', posted:'11/27', title:'講演会プリントの保管', dateLabel:'講演会当日まで', details:['配布された講演会のプリントを当日までなくさず保管する。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAxMzM5MTUyNDYy' },
    { id:'eiken-course-check-nov27', cat:'no', subject:'英語', thread:'82回生', poster:'中尾有子', posted:'11/27', optional:true, title:'英検対策講座：申込内容の確認', dateLabel:'申込者・早めに確認', details:['クラスに配布された申込者名簿で受験コースなどを確認し、訂正があればすぐ英語科教員へ申し出る。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAxMjYwODAxNTg2' },
    { id:'english-pre-final-nov27', cat:'no', subject:'英語', thread:'英語', poster:'本木綾子', posted:'11/27', title:'プレ2学期期末テスト', dateLabel:'期末テスト準備', details:['問題などのPDFを掲載。'], url:'https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/m/OTAxMjYwNzM3NjIx/details' },
    { id:'english-final-scope-nov27', cat:'no', subject:'英語', thread:'英語', poster:'本木綾子', posted:'11/27', title:'2学期期末テスト範囲：英語・単語', date:'2026-12-02', dateLabel:'12/1(火) 英語・12/2(水) 英単語', details:['教科書テスト（100点・50分）：教科書p.103〜122（Program 9〜10）、Keyワークp.146〜177（宿題以外も範囲）、新中問14〜16章。','授業プリント（文法⑩〜⑯）、動詞変化表（過去形）、Frozen p.5まで、Unitテスト。','単語テスト（30点・10分）：Keyワークp.152・168。'], url:'https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/m/OTAxMzIxOTExNzQ4/details' },
    { id:'math-plane-more6-nov27', cat:'no', subject:'数学', thread:'数学', poster:'森本奈央', posted:'11/27', title:'平面図形 もっと（6）', dateLabel:'学習資料', details:['問題と解答のPDFを掲載。'], url:'https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODkwODA2ODIxMjUw/details' },
    { id:'math-plane2-nov27', cat:'no', subject:'数学', thread:'数学', poster:'森本奈央', posted:'11/27', title:'平面図形（2）', dateLabel:'学習資料', details:['問題と解答のPDFを掲載。'], url:'https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODk3MjkzMTc1MzQx/details' },
    { id:'mail-QBQDSMKmrh', cat:'no', subject:'学校', thread:'', poster:'保護者向けメール', posted:'11/26', mail:true, optional:true, title:'漢検の申し込みについて（旧案内）', date:'2026-11-27', dateLabel:'旧締切11/27・続報あり', details:['旧案内は11/27中まで。団体申込は1000円割引。11/30の続報では、サイト障害のため復旧後の申込が可能と案内。'], mailPageUrl:'https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/QBQDSMKmrh' },
    { id:'oc-word-test-time-nov26', cat:'no', subject:'英語', thread:'82回生', poster:'本木綾子', posted:'11/26', title:'12/2 英単語・OCテスト時間変更', date:'2026-12-02', dateLabel:'12/2(水) 期末テスト', details:['テスト時間は30分から35分に変更。開始時刻の変更は発表されていません。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAxMjQwOTQwODEx' },

    { id:'japanese-w-final-nov26', cat:'no', subject:'国語', thread:'82回生', poster:'西出春菜', posted:'11/26', title:'国語ダブル：期末テスト', date:'2026-12-03', dateLabel:'12/3(木) 期末テスト', details:['200字の意見文を出題。これまでの意見文を見直して練習する。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAxMjQ4MTI1MTQz' },
    { id:'finland-briefing-nov27', cat:'no', subject:'学校', thread:'82回生', poster:'Matthew Collins', posted:'11/26', optional:true, title:'フィンランド交流会参加者への説明会', date:'2026-11-27', dateLabel:'11/27(金) 15:40', details:['リーフラボで説明会。出席できない場合はLLで直接またはロイロノートのメッセージでCollins先生に連絡。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkxNjM5MDA0NTU2' },
    { id:'violin-return-dec1', cat:'hw', subject:'音楽', thread:'82回生', poster:'矢沢まどか', posted:'11/26', title:'貸出バイオリンの返却', date:'2026-12-01', dateLabel:'12/1(火)まで・貸出者', details:['音楽会練習週間に備え、借りている生徒は返却手続きをする。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAxMjQxNzE5OTE2' },
    { id:'math-plane-more7-nov26', cat:'no', subject:'数学', thread:'数学', poster:'森本奈央', posted:'11/26', title:'平面図形 もっと（7）', dateLabel:'学習資料', details:[], url:'https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODk3MjkwMDkwNTQ4/details' },
    { id:'lost-property-cafeteria-nov25', cat:'no', subject:'学校', thread:'82回生', poster:'芝咲耶子', posted:'11/25', title:'落とし物：豊明の卒業記念品', dateLabel:'心当たりのある人', details:['11/20 16:40ごろ食堂前の棚にあった、82回生のものと思われる卒業記念品。心当たりのある人は申し出る。'], url:'https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAxMTYwMDkyMDk5' },
    { id:'english-jingle-bells-nov25', cat:'no', subject:'英語', thread:'英語', poster:'本木綾子', posted:'11/25', title:'Jingle Bells', dateLabel:'学習資料', details:['PDFを掲載。'], url:'https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/m/OTAwNzkzODI0MDA1/details' },
  {
    "cat": "no",
    "subject": "学校",
    "thread": "82回生",
    "posted": "10/19",
    "id": "cafeteria-refund-oct15",
    "dateLabel": "10/19の週または翌週に利用",
    "title": "10/15の食券：返金せず今週・来週に利用【訂正】",
    "details": [
      "返金できる旨の以前の案内を訂正。10/15の食券は今週中、もしくは来週中に利用する。",
      "利用時に10/15の食券であることを伝える。メニューは10/15と異なる場合あり。"
    ],
    "poster": "宮地潤子",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODc0MDcwNjUwNTUx"
  },
  {
    "id": "mail-QA3IbhXvWl",
    "cat": "no",
    "dateLabel": "10/19 説明動画配信済み",
    "subject": "全体",
    "title": "2027年度からの新たな体制についてのご報告（続報2）",
    "details": [
      "2027年度の新体制に関する保護者向け説明動画は10/19に配信済み。FAQとご意見・ご質問フォームも同日に案内。",
      "中学生には十月祭片付け日の10/12(月)に、文化祭についての今後の質問受付・説明会の予定を案内",
      "文化祭は専門のワーキングチームで検討中",
      "10/12の案内までは生徒が十月祭に専念できるよう、保護者にも協力を依頼"
    ],
    "thread": "",
    "poster": "保護者向けメール",
    "posted": "10/3",
    "mail": true,
    "mailPageUrl": "https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/QA3IbhXvWl"
  },
  {
    "id": "science2-resubmit-oct19",
    "title": "理科2分野：プリント再提出・貼り直し",
    "dateLabel": "再提出期限の指定なし",
    "cat": "hw",
    "details": [
      "1・2・3組の前回授業プリントを返却。青いハンコの人は再提出。再提出全般の締切は本文記載なし。"
    ],
    "subject": "理科",
    "thread": "82回生",
    "poster": "大越佳子",
    "posted": "10/12",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkwNDY2MDkzMDI4"
  },
  {
    "cat": "no",
    "thread": "82回生",
    "posted": "10/16",
    "id": "sports-key-oct19",
    "dateLabel": "10/19(月)から",
    "subject": "体育部",
    "title": "縦割りクラス対抗 空カギチェック開始",
    "details": [
      "体育部は終礼後の集計を忘れずに行ってください。"
    ],
    "poster": "押切衣舞",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkyNTMxNTczOTQx"
  },
  {
    "id": "midterm-oct28",
    "cat": "no",
    "date": "2026-10-28",
    "dateLabel": "10/28 (水)",
    "title": "2学期中間テスト：10/28",
    "subject": "テスト",
    "thread": "82回生",
    "poster": "松本珠希",
    "posted": "10/16",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODc0MDAxNzUzNTA1/details",
    "details": [
      "8:50〜9:30 数学（1次方程式の利用・40分）",
      "9:45開始 社会（馬場）：10/23の連絡で35分から25分へ変更。開始時刻の変更連絡はなし。",
      "10:35〜11:25 国語（鈴木・50分）",
      "11:40〜11:50 英語（単語・10分）"
    ]
  },
  {
    "id": "midterm-oct29",
    "cat": "no",
    "date": "2026-10-29",
    "dateLabel": "10/29 (木)",
    "title": "2学期中間テスト：10/29",
    "subject": "テスト",
    "thread": "82回生",
    "poster": "松本珠希",
    "posted": "10/16",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODc0MDAxNzUzNTA1/details",
    "details": [
      "8:50〜9:25 理科（大越・山本・小山・田悟・35分）",
      "9:40〜10:30 英語（50分）",
      "10:45〜11:15 保体（石井・30分）"
    ]
  },
  {
    "cat": "no",
    "thread": "82回生",
    "poster": "大越佳子",
    "posted": "10/17",
    "id": "science2-midterm-oct29",
    "date": "2026-10-29",
    "dateLabel": "10/29(木) 理科2分野",
    "subject": "理科",
    "title": "理科2分野：中間テスト範囲",
    "details": [
      "プリントNo.11〜14。",
      "No.11・12の地学分野は、マイクリアと理科便覧も確認する。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODc0MDQyNDUzMzU2"
  },
  {
    "id": "sogaku-apply-oct30",
    "title": "式典の奏楽オーディション：応募受付",
    "date": "2026-11-05",
    "dateLabel": "11/5 (木) まで【延長】",
    "details": [
      "始業式・終業式などの式典奏者を募集。クラシック音楽で5分以内ほどの曲が望ましい。",
      "ロイロノート（ヴァイオリン）の資料箱の案内を参考に音楽科へ応募。",
      "全員分の学年・組・番号・氏名、作曲者と作品名（作品番号・調性・楽章）、編成、演奏時間を伝える。",
      "オーディションは11/11 12:45開始、声楽器楽室。昼食後に集合し、音鳴らしをして待つ。学年順に実施。"
    ],
    "cat": "no",
    "subject": "音楽",
    "thread": "82回生",
    "posted": "10/30",
    "optional": true,
    "poster": "矢沢まどか",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk2NzQyMjYwNzU3"
  },
  {
    "id": "midterm-oct30",
    "cat": "no",
    "date": "2026-10-30",
    "dateLabel": "10/30 (金)",
    "title": "2学期中間テスト：10/30",
    "subject": "テスト",
    "thread": "82回生",
    "poster": "松本珠希",
    "posted": "10/16",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODc0MDAxNzUzNTA1/details",
    "details": [
      "8:50〜9:40 社会（宮崎・平野・50分）",
      "9:55〜10:30 理科（松本・35分）",
      "10:45〜11:35 数学（比例反比例・50分）"
    ]
  },
  {
    "id": "mail-Q99IMEuDYr",
    "cat": "no",
    "date": "2026-10-31",
    "dateLabel": "9/11〜10/31 販売期間",
    "subject": "82回生",
    "title": "行事写真インターネット販売のご案内",
    "details": [
      "7月の軽井沢三泉寮生活のスナップ写真をサイトで販売",
      "ご希望の方はサイトに登録して購入（お嬢様の写真のみ・SNS等への2次利用不可）",
      "販売期間: 9/11〜10/31"
    ],
    "thread": "",
    "poster": "保護者向けメール",
    "posted": "9/9",
    "mail": true,
    "mailUrl": "https://object-storage.tyo2.conoha.io/v1/nc_8bd5c69d2f434c1eb45a209a9092bdeb/y-line-jwu-j-net/Q99IMD05b3",
    "mailPageUrl": "https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/Q99IMEuDYr"
  },
  {
    "id": "cal10",
    "cat": "no",
    "dateLabel": "10月の開室予定",
    "subject": "全体",
    "title": "10月 Study Commonsカレンダー【資料】",
    "details": [
      "10/5〜7・22〜23は13:00〜19:00、10/8・28〜29は13:00〜16:00開室",
      "10/27の開室時間は13:00〜19:00に訂正",
      "十月祭準備日の10/8・10/9は高校生向け。中学生で利用を希望する場合は國澤先生に相談",
      "10/9は本文・PDF見出しでは開室とある一方、カレンダー欄には担当者・時間の記載がなく要確認",
      "10/2訂正連絡：学芸部はクラス掲示の日程表の10/27開室時間を13:00〜19:00へペンで修正"
    ],
    "thread": "82回生",
    "poster": "國澤恒久",
    "posted": "10/2",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODY5OTQwMzY4MTEw/details",
    "date": "2026-10-31"
  },
  {
    "id": "shop-oct2026",
    "cat": "no",
    "date": "2026-10-31",
    "dateLabel": "10月の開室日程",
    "subject": "全体",
    "title": "実業部開室日程（10月）",
    "details": [
      "開室日は10/2・5・7・9・16・19・21・23・26・28・30、いずれも8:30〜13:30",
      "十月祭準備の10/8(木)は休業、10/9(金)は13:30まで。両日とも午後の準備に間に合うよう、部長を中心に顧問と相談して必要な物を計画的に用意",
      "10/10・11は十月祭に出店（店舗は休業）。10/13〜15は休業",
      "10/1・12の営業時間は資料に記載なし",
      "通学靴（牛革ローファー）の取り扱い・見本あり",
      "商品交換は事前連絡のうえ、購入時の状態・レシート付きで7営業日以内に持参"
    ],
    "thread": "82回生",
    "poster": "宮地潤子",
    "posted": "10/4",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODg4OTQ1ODA3OTM5/details"
  },
  {
    "id": "entrance-supporters-nov14",
    "cat": "no",
    "optional": true,
    "date": "2026-11-04",
    "dateLabel": "11/4 (水) 申込締切【11/14実施】",
    "subject": "学校",
    "title": "11/14 入試体験会サポーターズ募集",
    "details": [
      "受付・教室/控室担当・相談コーナーのサポーターを募集。",
      "添付フォームで11/4(水)までに申込み。",
      "11/14(土)、早い係は8:00頃集合、遅い係は12:30頃解散予定。",
      "申込者には後日説明の会を実施。"
    ],
    "thread": "82回生",
    "poster": "馬場友紀",
    "posted": "10/15",
    "hasLink": true,
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkyMjgxMjEwMzM3"
  },
  {
    "id": "accompanist-audition-nov4",
    "title": "音楽会：合唱伴奏オーディション",
    "date": "2026-11-04",
    "dateLabel": "11/4 (水) 予定【希望者】",
    "details": [
      "時間は後日連絡。伴奏希望の申出は10/16までにロイロで。"
    ],
    "cat": "no",
    "subject": "音楽",
    "thread": "82回生",
    "poster": "阿佐美優子",
    "posted": "10/15",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODcwMjA0NTUzMDky",
    "optional": true
  },
  {
    "cat": "no",
    "thread": "82回生",
    "poster": "大越佳子",
    "posted": "10/17",
    "id": "stargazing-nov6",
    "date": "2026-11-06",
    "dateLabel": "11/6(金)",
    "title": "天体観望会",
    "details": [
      "参加希望者向け。申込書の提出期限は10/23(金)に延長。",
      "今回の連絡には開催時刻・場所の記載なし。"
    ],
    "subject": "理科",
    "optional": true,
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkyNzg5NTYzNTA0"
  },
  {
    "id": "sogaku-audition-nov11",
    "title": "式典の奏楽オーディション",
    "date": "2026-11-11",
    "dateLabel": "11/11 (水) 12:45開始",
    "details": [
      "受験申込済みの生徒は、昼食後に声楽室へ集合。1年生の合奏は12:57頃の開始予定。",
      "スムーズに準備できるよう集合し、音鳴らしをして待つ。応募締切は11/5。"
    ],
    "cat": "no",
    "subject": "音楽",
    "thread": "82回生",
    "posted": "11/11",
    "optional": true,
    "poster": "矢沢まどか",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkxMDc1Njk3NjQ5"
  },
  {
    "cat": "no",
    "optional": true,
    "subject": "校外活動",
    "thread": "82回生",
    "poster": "國澤恒久",
    "posted": "10/16",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODkyNTI0NzA3NDQw/details",
    "id": "thinkflat-entry-nov13",
    "date": "2026-11-13",
    "dateLabel": "11/13(金) 二次プレエントリー",
    "title": "THINK FLAT CAMP U-18：二次応募",
    "details": [
      "二次プレエントリーは11/13(金)、エントリーシート提出は11/16(月)まで。合格発表は11/24(火)。",
      "一次応募多数の場合、二次募集を打ち切る場合があります。"
    ]
  },
  {
    "id": "bsched-oct-nov",
    "cat": "no",
    "date": "2026-11-30",
    "dateLabel": "10〜11月",
    "subject": "部活",
    "title": "2026年10〜11月 練習日程表【資料】",
    "details": [
      "11月以降は10/30配信の11〜12月予定表を優先。11/14は午前練習へ変更。",
      "10/30の練習は中止（10/28連絡）。体育館が使用できないため、月間表の練習予定を取り消し。",
      "午前練習は8:30〜12:00、午後練習は13:00〜16:00",
      "10/13の振替休日の練習は人数確認後に相談して決定。10/12午前練習も未確定",
      "11/21は午前練習の予定に疑問符があり、午後になる可能性もある"
    ],
    "thread": "バスケ",
    "posted": "10/1",
    "poster": "山本昂宏",
    "url": "https://classroom.google.com/c/MzI3NTczNzQyMTQy/m/ODY5OTY5NDE3NDgy/details"
  },
  {
    "cat": "no",
    "optional": true,
    "subject": "校外活動",
    "thread": "82回生",
    "poster": "國澤恒久",
    "posted": "10/16",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODkyNTI0NzA3NDQw/details",
    "id": "thinkflat-camp-dec29",
    "date": "2026-12-29",
    "dateLabel": "12/25(金)〜29(火)",
    "title": "THINK FLAT CAMP U-18：5日間のウインターキャンプ",
    "details": [
      "中1〜高3対象、東京都内の会場を予定。毎日10:00〜18:00、5日間を通して参加。最終日の懇親会は任意参加で21:00頃終了予定。",
      "チームで実現したい社会に向けた仕組みを考え、グループワークと発表に取り組みます。",
      "参加費15,000円。交通費・宿泊費・食事費は別。事前応募・選考があります。"
    ]
  },
  {
    "id": "mail-QAFGSt99fG",
    "title": "第49回 能楽鑑賞会：二次募集",
    "date": "2027-01-16",
    "dateLabel": "2027/1/16 (土) 14:00開演",
    "details": [
      "国立能楽堂。13:00開場、14:00開演、16:10終演予定。能「葵上」、狂言「棒縛」。",
      "1・2年生は希望者参加。家族・友人も参加可。本校中学生は標準服着用。",
      "1人2,000円、納入後は返金不可。二次申込みは11/2〜13で、定員超過時は抽選。",
      "支払い・チケットは参加可能な方へ11月中旬頃メールで連絡。"
    ],
    "cat": "no",
    "subject": "学校",
    "thread": "",
    "posted": "11/2",
    "optional": true,
    "poster": "保護者向けメール",
    "mail": true,
    "mailPageUrl": "https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/QAUDsjGPXL",
    "mailUrl": "https://object-storage.c3j1.conoha.io/v1/AUTH_adf35b4d7a594dd89ae73ed67cfc1169/jwu-j-net/QAUDsiHvEn"
  },
  {
    "id": "gika-sakurabo-sep18",
    "cat": "hw",
    "dateLabel": "9月の授業連絡（今週の準備は10/20連絡を優先）",
    "subject": "技術家庭",
    "title": "技術・家庭科 サクラボ授業の準備・記事を読む宿題",
    "details": [
      "9/18時点の授業案内はサクラボ",
      "iPad、教科書、ファイル、筆記用具をマイバッグ等にまとめて持参",
      "添付記事を読んでくる"
    ],
    "thread": "82回生",
    "poster": "菊池菜々世",
    "posted": "9/18",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODg0Njc1NDIzODEw"
  },
  {
    "id": "otoshimono1",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "全体",
    "title": "落とし物の展示について",
    "details": [
      "生徒玄関前に今年度の落とし物を展示中",
      "終業式までに取りに来ないものは夏休み中に処分",
      "貴重品は校務センターで預かり中(同じく終業式まで)"
    ],
    "thread": "82回生",
    "poster": "西出春菜",
    "posted": "7/10",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODcwNDQzMzk2OTMy"
  },
  {
    "id": "hokendayori1",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "保健",
    "title": "保健だよりNo.3【資料】",
    "details": [
      "健康手帳・デジタルデトックス・校外授業・睡眠時間について"
    ],
    "thread": "82回生",
    "poster": "西田早苗",
    "posted": "7/10",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODcwMzgwOTIwNzk2/details"
  },
  {
    "id": "orc1",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "英語",
    "title": "Oxford Reading Club トライアル案内",
    "details": [
      "サイトでユーザーID/パスワードでログイン→「コードを入力」",
      "トライアルコード: ORCLAURA2026"
    ],
    "thread": "英語",
    "poster": "本木綾子",
    "posted": "7/10",
    "url": "https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/p/ODU1NDkxMTQzMzgx"
  },
  {
    "id": "engmat2",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "英語",
    "title": "Oxford Reading Club【資料】",
    "details": [],
    "thread": "英語",
    "poster": "本木綾子",
    "posted": "7/7",
    "url": "https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/m/ODcwMzE0OTc3MjM4/details"
  },
  {
    "id": "engtest1",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "英語",
    "title": "英語 夏休み明けテスト範囲",
    "details": [
      "新中学問題集6〜8章すべて",
      "ウイニングサマー 文章問題すべて（ただし8章は除く）・単語も出題"
    ],
    "thread": "82回生",
    "poster": "本木綾子",
    "posted": "8/31",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODc2NTE0Njk1NTY4"
  },
  {
    "id": "engtest2",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "英語",
    "title": "夏休み明けテスト 模範解答【資料】",
    "details": [
      "休み明けテストの模範解答PDFを配信"
    ],
    "thread": "英語",
    "poster": "平岡裕子",
    "posted": "9/15",
    "url": "https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/m/ODg0ODU5NTg0MzE1/details"
  },
  {
    "id": "eng5",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "英語",
    "title": "夏休みの注意事項（英語科より）",
    "details": [
      "夏休み明けテスト：ウイニングサマー各単元の「この夏おぼえる単語」から10〜20個をスペル（英語）で覚える",
      "Oxford Big Readコンテスト応募希望者：LL教室に画用紙あり（読んだ本のポスターを描いて応募）",
      "Oxford Reading Clubマンスリーレポート：学習状況ページをスクショしてロイロの提出箱に提出"
    ],
    "thread": "82回生",
    "poster": "本木綾子",
    "posted": "7/17",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/Nzk4NDYyMzkyMjIy"
  },
  {
    "id": "jpndblw1",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "国語ダブル",
    "title": "1学期国語Wテスト採点基準（ロイロ資料箱）",
    "details": [
      "テストの振り返り・解説スライドをロイロの資料箱に配信中",
      "自分の解答と比較して次のテストに活かす"
    ],
    "thread": "国語",
    "poster": "西出春菜",
    "posted": "7/11",
    "url": "https://classroom.google.com/c/ODY0MDgzNTIwNTQ5/p/ODcwNDk4ODc4NzMw"
  },
  {
    "id": "jpndblw2",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "国語ダブル",
    "title": "国語ダブル宿題は集めません",
    "details": [
      "自分の作品ファイルに綴じておく",
      "初回授業でチェック"
    ],
    "thread": "82回生",
    "poster": "西出春菜",
    "posted": "9/4",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODc3NTgzMjc4MTc0"
  },
  {
    "id": "hc1",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "保健",
    "title": "健康診断の結果配布",
    "details": [
      "4/25実施分の個人結果を担任経由で配布中",
      "フォロー健診の結果配布は後日",
      "受診報告は速やかに保健室へ提出"
    ],
    "thread": "82回生",
    "poster": "西田早苗",
    "posted": "6/16"
  },
  {
    "id": "hc3",
    "cat": "no",
    "dateLabel": "当面の間",
    "optional": true,
    "subject": "保健",
    "title": "アナフィラキシー親子のための懇談会（神奈川県後援）",
    "details": [
      "アナフィラキシーのある親子向け懇談会（神奈川県後援）",
      "参加希望の場合はClassroom添付資料を確認のうえ主催者に直接申込み"
    ],
    "thread": "82回生",
    "poster": "西田早苗",
    "posted": "8/31",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODc2NTE0ODY1MzI4"
  },
  {
    "id": "hc2",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "保健",
    "title": "健康手帳回収（始業式）",
    "details": [
      "始業式に健康手帳を回収",
      "保健だよりを参照して必要事項の確認・記入・捺印の上、担任に提出",
      "始業式に出せなかった人は保健室に直接提出"
    ],
    "thread": "82回生",
    "poster": "西田早苗",
    "posted": "8/31",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODU2MDU2MDI1Mjgx"
  },
  {
    "id": "jwu1",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "保健",
    "title": "中学生と作る！クロスサイエンス 健康づくりプロジェクト",
    "details": [
      "日本女子大学食科学部と連携し骨量・体組成を測定するプログラム（任意参加・無料）",
      "9/9・10・11・24・25の昼休みと放課後、本館1階ロビー（事務室前）で実施",
      "参加には同意書と食生活アンケートが必要（登校日に書面配布予定）"
    ],
    "thread": "82回生",
    "poster": "西田早苗",
    "posted": "8/31",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODc0OTA1NzU2ODEz"
  },
  {
    "id": "taisoku1",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "保健",
    "title": "2学期 身体測定（個別実施）",
    "details": [
      "集団ではなく個別に実施",
      "昼休みや放課後など都合の良い時に保健室前で測定し、記録用紙を保健室に提出",
      "結果は健康手帳に転記"
    ],
    "thread": "82回生",
    "poster": "西田早苗",
    "posted": "9/4",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODc1NDY3MDE3MTUz"
  },
  {
    "id": "sc1",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "全体",
    "title": "スタディコモンズ利用者が多いときの注意",
    "details": [
      "10/29は最新連絡を優先：13:00〜16:00、403（サイレント）・404/405（コラボ）。最終下校時刻以降の1年生の待機は406。",
      "テスト前は利用者が増加。溢れた場合は1年1・2組の普通教室も活用（メンター指示に従う）",
      "17:40以降はスタコモ部屋に移動",
      "退室時：机・椅子を元の位置に戻す／消しカスをゴミ箱へ／机の中に忘れ物なし"
    ],
    "thread": "82回生",
    "poster": "國澤恒久",
    "posted": "6/25",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODU1MzAxNjI0OTM5/details"
  },
  {
    "id": "u3",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "全体",
    "title": "お昼休みのルール制限",
    "details": [
      "カラス出没のため、4階屋上での昼食は禁止"
    ],
    "thread": "82回生",
    "poster": "大越佳子",
    "posted": "6/9"
  },
  {
    "id": "jig1",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "全体",
    "title": "実業部の営業日（7・8月）について",
    "details": [
      "実業部を利用する際は営業日・営業時間を確認"
    ],
    "thread": "82回生",
    "poster": "宮地潤子",
    "posted": "7/6",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODU1NDI1OTc4MjI5"
  },
  {
    "id": "jig2",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "全体",
    "title": "実業部開室日程（9月）・コート予約販売",
    "details": [
      "9月の実業部開室日程・コートの予約販売案内。Classroom添付PDFで確認を（保護者と一緒に）"
    ],
    "thread": "82回生",
    "poster": "宮地潤子",
    "posted": "8/31",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODY5MzEyOTk5ODEz/details"
  },
  {
    "id": "cal9",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "全体",
    "title": "9月カレンダー【資料】",
    "details": [
      "9月のスタディコモンズカレンダーを配信。教室にも掲示"
    ],
    "thread": "82回生",
    "poster": "國澤恒久",
    "posted": "9/4",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODc3NTUxNTUyNjYz/details"
  },
  {
    "id": "bijutsu1",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "美術",
    "title": "美術 2学期初回授業（持ち物案内）",
    "details": [
      "「私の木」版画の続きを実施。1学期と同じ持ち物を持参",
      "持ち物: 絵の具セット(アキーラ・筆必須)、iPad、割烹着、クロッキー帳、筆記用具",
      "アキーラの色が少ない人は早めに買い足しを"
    ],
    "thread": "82回生",
    "poster": "芝咲耶子",
    "posted": "9/8",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODY5NDk5MDg1NjY0"
  },
  {
    "id": "jikugai1",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "全体",
    "title": "十月祭5日間の流れ【資料】",
    "details": [
      "保護者あて配付の十月祭お知らせと合わせて確認を",
      "印刷したものは今月末の「十月祭諸注意の会」で配付予定"
    ],
    "thread": "82回生",
    "poster": "中尾有子",
    "posted": "9/8",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODc1NzExNzczMDE3"
  },
  {
    "id": "gika1",
    "cat": "no",
    "dateLabel": "9月の授業連絡（今週の準備は10/20連絡を優先）",
    "subject": "技術家庭",
    "title": "技術・家庭科より（刺繍キット・今週の授業）",
    "details": [
      "宿題の刺繍キット：ロイロで返却があった人は授業初日の作品提出までに直す",
      "9/7時点の授業案内はサクラボで技術分野",
      "持ち物: iPad(充電必須)、三角巾、刺繍キット、ファイル、技術の教科書、筆記用具（エコバッグ推奨）"
    ],
    "thread": "82回生",
    "poster": "菊池菜々世",
    "posted": "9/7",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODY5NDU0NTQxMTc0"
  },
  {
    "id": "sugaku_kyoshitsu1",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "数学",
    "title": "数学ダブル 教室入れ替え（2学期）",
    "details": [
      "2学期のダブル授業の教室は1学期と逆に変更",
      "前半クラス: 数学メディア／後半クラス: ホームルーム（座席順は変更なし）"
    ],
    "thread": "82回生",
    "poster": "山口朋子",
    "posted": "9/9",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODc4NDEwNzczMDgw"
  },
  {
    "id": "toshoiin1",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "全体",
    "title": "図書委員へ：曜日決定・仕事開始",
    "details": [
      "明日から仕事開始",
      "ロイロノートに送付されたカードを確認"
    ],
    "thread": "82回生",
    "poster": "久保文香",
    "posted": "9/9",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODY5NTI1ODgxMTg1"
  },
  {
    "id": "seikatsu1",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "全体",
    "title": "各クラス生活部部長へ：清掃方法の伝達",
    "details": [
      "本日の終礼・自治の会で伝えた清掃方法を教室で伝達",
      "特にごみの捨て方に注意"
    ],
    "thread": "82回生",
    "poster": "西出春菜",
    "posted": "9/9",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODc4MTUyMjM5ODA5"
  },
  {
    "id": "taiiku2",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "体育",
    "title": "2学期の体育（石井先生クラス）は中間テストまで保健",
    "details": [
      "これまでのプリント・教科書を持参"
    ],
    "thread": "82回生",
    "poster": "石井靖子",
    "posted": "9/9",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODc4NDE2MDQzMzg5"
  },
  {
    "id": "mathres1",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "数学",
    "title": "完成ノート3章1次方程式の利用【資料】",
    "details": [
      "抜粋問題・解答のPDFを配信"
    ],
    "thread": "数学",
    "poster": "森本奈央",
    "posted": "9/8",
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODc3ODQ2ODI0NDA4/details"
  },
  {
    "id": "mathres2",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "数学",
    "title": "1次方程式の利用もっと（１）【資料】",
    "details": [
      "演習プリント・解答のPDFを配信"
    ],
    "thread": "数学",
    "poster": "森本奈央",
    "posted": "9/10",
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODc3ODQ2OTY2MzA2/details"
  },
  {
    "id": "moshi1",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "全体",
    "title": "日曜日は本校で模試実施（生徒玄関整理のお願い）",
    "details": [
      "4階は試験会場ではないが、下校時は生徒玄関の整理整頓を",
      "靴は下足箱にきちんと入れ、靴以外の私物は置かない"
    ],
    "thread": "82回生",
    "poster": "國澤恒久",
    "posted": "9/11",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODg0MjU5ODc4OTA3"
  },
  {
    "id": "cal7",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "全体",
    "title": "7月カレンダー【資料】",
    "details": [],
    "thread": "82回生",
    "poster": "國澤恒久",
    "posted": "6/30",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/Nzk4MzUwNTg4NDY5/details"
  },
  {
    "id": "n7",
    "cat": "no",
    "dateLabel": "夏休み",
    "optional": true,
    "subject": "課外活動",
    "title": "労働の未来会議2026（中高生向け社会学習）",
    "details": [
      "プレゼン・コンテストや企業訪問ができるイベント",
      "締切など詳細は配布PDF／メール連絡網を確認",
      "保護者と相談して参加を検討"
    ],
    "thread": "82回生",
    "poster": "國澤恒久",
    "posted": "6/8"
  },
  {
    "id": "soumu3",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "全体",
    "title": "総務サポーターズ 1学期振り返りアンケート",
    "details": [
      "1学期間のサポーターズ活動への感謝とアンケート依頼。2学期も再募集予定",
      "フォームリンクはClassroomの投稿から確認"
    ],
    "thread": "総務",
    "poster": "山本昂宏",
    "posted": "8/31",
    "url": "https://classroom.google.com/c/ODYxMzQ0NDY1OTgx/p/ODcyNDg1NTU3MDA4"
  },
  {
    "id": "soumu2",
    "cat": "no",
    "dateLabel": "夏休み",
    "optional": true,
    "subject": "課外活動",
    "title": "夏休み総務サポーターズ活動（希望者のみ）",
    "details": [
      "十月祭準備や2学期準備のサポート活動（希望者対象）",
      "①事前にフォームを提出、または②参加申込書を持参して当日参加（連絡帳でも可）"
    ],
    "thread": "総務",
    "poster": "山本昂宏",
    "posted": "7/17",
    "url": "https://classroom.google.com/c/ODYxMzQ0NDY1OTgx/p/Nzk4NDYzODMyMjkz"
  },
  {
    "id": "act1",
    "cat": "no",
    "dateLabel": "夏休み",
    "subject": "全体",
    "title": "夏休み生徒活動日程表（クラブ・委員会等）【資料】",
    "details": [],
    "thread": "82回生",
    "poster": "斉当かおり",
    "posted": "7/14",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODcwNjUwOTE5NDQ3/details"
  },
  {
    "id": "bsched1",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "部活",
    "title": "2026年 9〜10月 練習日程表【資料】",
    "details": [
      "9/12(土)午後は麻生中・田島中との練習試合（麻生中フルメンバー）。詳細はリンク先PDFで確認を"
    ],
    "thread": "バスケ",
    "poster": "山本昂宏",
    "posted": "8/25",
    "url": "https://classroom.google.com/c/MzI3NTczNzQyMTQy/m/ODc1NzE2NTQ1MDI1/details"
  },
  {
    "id": "b5",
    "cat": "no",
    "dateLabel": "夏休み",
    "subject": "部活",
    "title": "2026年 私学選手権大会 日程",
    "details": [
      "8/22(土)・23(日)・29(土)・30(日)、9/6(日)・13(日)・20(日)・21(月・祝)",
      "予備日: 9/22(火・祝)・23(水・祝)",
      "直前にならないと日程が確定しないことが多いとのこと"
    ],
    "thread": "バスケ",
    "poster": "山本昂宏",
    "posted": "6/18",
    "url": "https://classroom.google.com/c/MzI3NTczNzQyMTQy/p/ODU1MjEzMDI2OTgy"
  },
  {
    "id": "bmat1",
    "cat": "no",
    "dateLabel": "夏休み",
    "subject": "部活",
    "title": "2026年夏休み予定表【資料】（少し追記）",
    "details": [
      "確定版からさらに一部追記されました（詳細はリンク先で確認）"
    ],
    "thread": "バスケ",
    "poster": "山本昂宏",
    "posted": "7/16",
    "url": "https://classroom.google.com/c/MzI3NTczNzQyMTQy/m/ODcwNzM1MjU1MTIz/details"
  },
  {
    "id": "b4",
    "cat": "no",
    "dateLabel": "常時",
    "subject": "部活",
    "title": "欠席・遅刻連絡のルール",
    "details": [
      "休日の欠席・遅刻早退：保護者がメール連絡網（または電話）で連絡",
      "平日練習に私用で出られない：連絡帳で提出",
      "平日練習に学校活動（委員会・補習・再試・面談など）で出られない：口頭で顧問に連絡"
    ],
    "thread": "バスケ",
    "poster": "山本昂宏",
    "posted": "6/5"
  },
  {
    "id": "mail-Q9IGO09EcP",
    "cat": "no",
    "dateLabel": "2027年度から",
    "subject": "全体",
    "title": "2027年度からの新たな体制についてのご報告（続報）",
    "details": [
      "2027年度から中高の一体化・一貫化を進め、週6日制へ移行。授業は週33時間（土曜4時間・水曜5時間、ほかの曜日は6時間）",
      "同じ内容の中高クラブを強制的に統合せず、合同活動も含めて引き続き検討",
      "運動会・音楽会は中高別開催を継続。十月祭ともみじ祭は同日開催へ移行（行事委員会は中高別、文化祭時期はもみじ祭頃を想定）",
      "10/19に説明動画のご意見・ご質問フォームを案内。文化祭や土曜日の運用など検討中事項への意見も受け付け、質問への回答はFAQで順次公開する。"
    ],
    "thread": "",
    "poster": "保護者向けメール",
    "posted": "9/18",
    "mail": true,
    "mailUrl": "https://object-storage.tyo2.conoha.io/v1/nc_8bd5c69d2f434c1eb45a209a9092bdeb/y-line-jwu-j-net/Q9IGO0WP3b",
    "mailPageUrl": "https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/Q9IGO09EcP"
  },
  {
    "id": "mail-Q9JGoXZjuD",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "全体",
    "title": "通学路の不審者情報について",
    "details": [
      "通学路で、始業後に単独歩行中の高校生を対象とする類似事案が発生",
      "登下校やクラブ活動で登校する際は、できるだけ複数人で歩き、不審者を見かけた・遭遇した場合は警察官または警備員へ知らせる",
      "学校は警察へ通報済みで、警備員とともに警戒を強化中"
    ],
    "thread": "",
    "poster": "保護者向けメール",
    "posted": "9/19",
    "mail": true,
    "mailPageUrl": "https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/Q9JGoXZjuD"
  },
  {
    "id": "mail-Q9PHeaYXzc",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "全体",
    "title": "通学路の不審者について",
    "details": [
      "9/23の休日活動下校時、読売ランド前駅から正門までの通学路で高校生が不審者に遭遇（8月下旬の事案とは別件の可能性）",
      "警察官による巡回などの対応を強化中",
      "1人で登下校する際は周囲に注意し、不審者を見かけた・遭遇した場合は警察または警備員へ伝え、担任へ申し出る"
    ],
    "thread": "",
    "poster": "保護者向けメール",
    "posted": "9/25",
    "mail": true,
    "mailPageUrl": "https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/Q9PHeaYXzc"
  },
  {
    "id": "mail-Q99FEBibC9",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "全体",
    "title": "学園ニュースVol.294発行のお知らせ",
    "details": [
      "9/10発行。附属校園の特集記事や連載など、閲覧URLを配信",
      "読者アンケートへの協力依頼あり"
    ],
    "thread": "",
    "poster": "保護者向けメール",
    "posted": "9/10",
    "mail": true,
    "mailPageUrl": "https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/Q99FEBibC9"
  },
  {
    "id": "eng-oc-term2",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "英語",
    "title": "OC 2学期予定・Show and Tell評価表",
    "details": [
      "第2回はShow and Tell発表。その後はクラブ紹介、English Firsthand Access Unit 3、ハロウィーン活動、期末試験準備",
      "2学期の評価はShow and Tellと期末試験",
      "スピーチは20点満点: 内容7点・明瞭さ4点・速さとリズム4点・アイコンタクト3点・写真等の視覚資料2点"
    ],
    "thread": "英語",
    "poster": "Matthew Collins",
    "posted": "9/11",
    "url": "https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/p/ODc4MTM3ODkyNjM1",
    "hasLink": true
  },
  {
    "subject": "英語",
    "thread": "英語",
    "poster": "本木綾子",
    "posted": "9/9",
    "url": "https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/m/ODcyNjkwMzk5MDcz/details",
    "id": "eng-song-sep",
    "cat": "no",
    "dateLabel": "当面の間",
    "title": "I Don't Think That I Like Her【資料】",
    "details": [
      "英語歌詞と日本語訳を掲載した教材PDF"
    ]
  },
  {
    "id": "tokyo-u-winter",
    "cat": "no",
    "dateLabel": "冬学期",
    "optional": true,
    "subject": "英語",
    "title": "東京大学金曜特別講座 冬学期受講案内",
    "details": [
      "10/2(金)から冬学期を開始",
      "17:30から自宅でオンライン受講できる人が対象",
      "興味のある人は本木先生へ連絡"
    ],
    "thread": "82回生",
    "poster": "本木綾子",
    "posted": "9/15",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODg1MTAxMDM1MzQ3",
    "hasLink": true
  },
  {
    "id": "eng-gakuryoku-sep",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "英語",
    "title": "英語 学力推移調査",
    "details": [
      "問題を配布。力試しとして取り組む"
    ],
    "thread": "82回生",
    "poster": "本木綾子",
    "posted": "9/15",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODg0ODY4OTc5NzY0"
  },
  {
    "id": "soumu-welcome-speech-sep16",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "全体",
    "title": "ようこそ先輩 グループ会のはじめ・終わりの言葉担当者へ",
    "details": [
      "下書きをグループ会担当の先生または担任に確認してもらう",
      "確認後、原稿用紙に清書。原稿用紙は総合委員から受け取る"
    ],
    "thread": "82回生",
    "poster": "宮崎可奈子",
    "posted": "9/16",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODczMDQyMTEwODQ5"
  },
  {
    "id": "kokugo-gakuryoku-sep16",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "国語",
    "title": "国語 学力推移調査",
    "details": [
      "問題を配布。力試しとして取り組む"
    ],
    "thread": "82回生",
    "poster": "鈴木秀一",
    "posted": "9/16",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODg1MzA5NTA5OTE2"
  },
  {
    "id": "math-equation-more2-sep16",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "数学",
    "title": "1次方程式の利用もっと（2）【資料】",
    "details": [
      "演習プリントと解答のPDFを配信"
    ],
    "thread": "数学",
    "poster": "森本奈央",
    "posted": "9/16",
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODc3ODQyNTE0NDMx/details"
  },
  {
    "id": "math-equation-test-sep18",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "数学",
    "title": "方程式の利用 小テストについて【資料】",
    "details": [
      "連休明けの小テストについて、試験範囲のPDFを配信",
      "各自、添付の試験範囲PDFを確認"
    ],
    "thread": "数学",
    "poster": "森本奈央",
    "posted": "9/18",
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODg1Mzc5NzMzMDY4/details"
  },
  {
    "id": "festival-ticket-names-sep24",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "全体",
    "title": "十月祭チケット：来校者氏名の記入",
    "details": [
      "チケット裏面の生徒氏名・来校者氏名欄を記入してから招待者へ渡す",
      "既に渡した場合は、招待者に来校者氏名の記入を依頼"
    ],
    "thread": "82回生",
    "poster": "中尾有子",
    "posted": "9/24",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODczMjIxMDk1Mzc1"
  },
  {
    "id": "math-gakuryoku-equation-sep25",
    "cat": "no",
    "dateLabel": "中間テストに向けて",
    "subject": "数学",
    "title": "学力推移調査「方程式の利用」の復習",
    "details": [
      "学力推移調査の選択問題5番「方程式の利用」は中間テストの範囲",
      "必ず取り組んでおく"
    ],
    "thread": "数学",
    "poster": "森本奈央",
    "posted": "9/25",
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/p/ODY5ODQ4Mzg2MDg3"
  },
  {
    "id": "kokugo-saijiki-term-end-sep28",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "国語",
    "title": "歳時記ノート：学期末のみ提出",
    "details": [
      "2学期から提出は学期末のみ",
      "提出がなくても、週に1ページは書く",
      "教員からコメントが欲しい場合は、授業時に担当教員へ提出"
    ],
    "thread": "82回生",
    "poster": "西出春菜",
    "posted": "9/28",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODg3NjI5MzI2MjQx"
  },
  {
    "id": "math-proportional-notes-sep28",
    "cat": "no",
    "dateLabel": "学習資料",
    "subject": "数学",
    "title": "比例・反比例 完成ノート解答【資料】",
    "details": [
      "比例・反比例の抜粋プリントと完成ノート解答を配信。",
      "小テストの日程は、別途掲載の実施・欠席者受験の最新連絡を参照。"
    ],
    "thread": "数学",
    "poster": "山口朋子",
    "posted": "10/15",
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODg3NjQyMjc1MzY1/details"
  },
  {
    "id": "eng-grammar-check-sep28",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "英語",
    "title": "Grammar Check",
    "details": [
      "英文のスペル・文法を確認できるReversoのサイトを案内"
    ],
    "thread": "英語",
    "poster": "本木綾子",
    "posted": "9/28",
    "url": "https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/p/ODg0NTA5NDcwODky",
    "hasLink": true
  },
  {
    "id": "math-proportional-more1-sep29",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "数学",
    "title": "比例・反比例 もっと（1）【資料】",
    "details": [
      "演習プリントと解答のPDFを配信"
    ],
    "thread": "数学",
    "poster": "山口朋子",
    "posted": "9/29",
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODg3Njk3MjUzOTk5/details"
  },
  {
    "id": "broadcast-festival-survey-sep29",
    "cat": "hw",
    "dateLabel": "今週中【2学期放送委員】",
    "subject": "全体",
    "title": "十月祭シフト希望アンケートの回答",
    "details": [
      "ロイロに配信された十月祭のシフト希望調査アンケートに、今週中に回答"
    ],
    "thread": "82回生",
    "poster": "遠山弥生",
    "posted": "9/29",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODg3Njc1NjAzNzY5"
  },
  {
    "id": "science2-outdoor-sep29",
    "cat": "no",
    "dateLabel": "今週から",
    "subject": "理科",
    "title": "理科2分野 屋外授業・持ち物確認",
    "details": [
      "今週から屋外で授業。必要な持ち物を確認しておく",
      "雨天は理科室で実施。判断が難しい場合は当日朝にClassroomで連絡"
    ],
    "thread": "82回生",
    "poster": "大越佳子",
    "posted": "9/29",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODg3NjU5NDg2NTg0"
  },
  {
    "id": "eng-unit6-answers-sep29",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "英語",
    "title": "Unit 6 解答【資料】",
    "details": [
      "Unit 6の解答PDFを配布"
    ],
    "thread": "英語",
    "poster": "平岡裕子",
    "posted": "9/29",
    "url": "https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/m/ODg3NjYzNzYyNTk2/details"
  },
  {
    "id": "festival-labels-sep29",
    "cat": "no",
    "dateLabel": "至急【十月祭行事委員】",
    "subject": "全体",
    "title": "十月祭：机・椅子ラベルの貼付・調査用紙提出",
    "details": [
      "ラベルが必要なクラスは封筒のラベルを受け取り、すぐに貼付",
      "モールと工芸室の机・椅子には貼らない",
      "調査用紙が未提出のクラスは至急提出"
    ],
    "thread": "82回生",
    "poster": "中尾有子",
    "posted": "9/29",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODg3OTA4MzQyNzIx"
  },
  {
    "id": "math-proportional-more2-sep29",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "数学",
    "title": "比例・反比例 もっと（2）【資料】",
    "details": [
      "演習プリントと解答のPDFを配布"
    ],
    "thread": "数学",
    "poster": "山口朋子",
    "posted": "9/29",
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODczNTYyNDc3MTc3/details"
  },
  {
    "id": "math-equation-return-sep30",
    "cat": "no",
    "dateLabel": "当面の間",
    "title": "方程式の利用 小テスト返却・解答配布",
    "details": [
      "40点満点の小テストを返却。解答PDFを配布",
      "16点以上25点未満の人は課題なし。きちんと復習するよう案内あり"
    ],
    "subject": "数学",
    "thread": "数学",
    "poster": "森本奈央",
    "posted": "9/30",
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODg3NjIxNjk4ODk2/details"
  },
  {
    "id": "festival-grade-duty-adjust-sep30",
    "cat": "no",
    "dateLabel": "至急【十月祭学年コーナー係】",
    "subject": "全体",
    "title": "十月祭 学年コーナー立ち番表の調整",
    "details": [
      "カラー印刷した立ち番表を各クラスで1部用意",
      "三浦さん・平野さんは、交代してもらえる人を探す"
    ],
    "thread": "82回生",
    "poster": "大越佳子",
    "posted": "9/30",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODg4MTc4MzQ1MTY0"
  },
  {
    "id": "math-proportional-more3-oct1",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "数学",
    "title": "比例・反比例 もっと（3）【資料】",
    "details": [
      "演習プリントと解答PDFを配布"
    ],
    "thread": "数学",
    "poster": "山口朋子",
    "posted": "10/1",
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODg4NDM1MzM3MjIw/details"
  },
  {
    "id": "math-proportional-more4-oct2",
    "cat": "no",
    "dateLabel": "当面の間",
    "subject": "数学",
    "title": "比例・反比例 もっと（4）【資料】",
    "details": [
      "演習プリントと解答PDFを配布"
    ],
    "thread": "数学",
    "poster": "山口朋子",
    "posted": "10/2",
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODczNjk4MjIyMDA5/details"
  },
  {
    "id": "lost-wallet-oct4",
    "cat": "no",
    "dateLabel": "持ち主の方へ",
    "subject": "全体",
    "title": "財布の忘れ物",
    "details": [
      "持ち主は大越先生まで申し出る"
    ],
    "thread": "82回生",
    "poster": "大越佳子",
    "posted": "10/4",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODg4OTQ5NTMwMTgz",
    "hasLink": true
  },
  {
    "id": "lost-items-oct8",
    "cat": "no",
    "dateLabel": "早めに引き取り",
    "subject": "生活",
    "title": "落とし物の引き取り・十月祭中の届け先",
    "details": [
      "今までの落とし物は落とし物棚に収納。なるべく早く引き取る。",
      "十月祭中に拾った物は自治会室前の棚ではなく校務センターへ。拾った場所・日時を落とし物カードに記入。"
    ],
    "thread": "82回生",
    "poster": "西出春菜",
    "posted": "10/8",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODg5ODgxNTYzNDMy",
    "hasLink": true
  },
  {
    "id": "umbrella-oct8",
    "cat": "no",
    "dateLabel": "10/8から",
    "subject": "生活",
    "title": "玄関の傘を回収・置き傘禁止",
    "details": [
      "10/8に玄関の傘立ての傘をすべて回収。当日持ち帰りたい人は西出先生へ。",
      "10/8以降、傘立てに置き傘をしない。"
    ],
    "thread": "82回生",
    "poster": "西出春菜",
    "posted": "10/8",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODczODk0NjYyNTcw"
  },
  {
    "id": "math-more5-oct6",
    "cat": "no",
    "dateLabel": "学習資料",
    "subject": "数学",
    "title": "比例・反比例 もっと（5）【資料】",
    "details": [
      "問題と解答PDFを配布。"
    ],
    "thread": "数学",
    "poster": "山口朋子",
    "posted": "10/6",
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODczODQ2MzkwOTY4/details"
  },
  {
    "id": "math-print1-oct6",
    "cat": "no",
    "dateLabel": "学習資料",
    "subject": "数学",
    "title": "比例・反比例 授業プリント（1）【資料】",
    "details": [
      "授業プリントと解答PDFを配布。"
    ],
    "thread": "数学",
    "poster": "山口朋子",
    "posted": "10/6",
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODg5MzQxMTE4MDI1/details"
  },
  {
    "id": "eng-snowman-oct6",
    "cat": "no",
    "dateLabel": "学習資料",
    "subject": "英語",
    "title": "Do You Want to Build a Snowman【資料】",
    "details": [],
    "thread": "英語",
    "poster": "平岡裕子",
    "posted": "10/6",
    "url": "https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/m/ODg3OTM0NzU5MzAy/details"
  },
  {
    "id": "bball-result-oct8",
    "cat": "no",
    "dateLabel": "結果配布",
    "subject": "部活",
    "title": "2026年度市総体 最終結果【資料】",
    "details": [
      "市総体の最終結果PDFを配布。"
    ],
    "thread": "バスケ",
    "poster": "押切衣舞",
    "posted": "10/8",
    "url": "https://classroom.google.com/c/MzI3NTczNzQyMTQy/m/ODg5ODYwNzM4MTc4/details"
  },
  {
    "id": "lost-items-oct10",
    "cat": "no",
    "subject": "学校",
    "title": "10/10の落とし物",
    "details": [
      "心当たりのある人は校務センターへ取りに行く。"
    ],
    "thread": "82回生",
    "poster": "西出春菜",
    "posted": "10/10",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODczOTIzNDQ4NjEw",
    "hasLink": true
  },
  {
    "id": "lost-items-oct11",
    "cat": "no",
    "subject": "学校",
    "title": "10/11の落とし物",
    "details": [
      "心当たりのある人は校務センターへ取りに行く。"
    ],
    "thread": "82回生",
    "poster": "西出春菜",
    "posted": "10/11",
    "hasLink": true,
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODczOTI2NjE1NDQw"
  },
  {
    "id": "lost-okoshi-oct12",
    "title": "落とし物の確認",
    "cat": "no",
    "details": [
      "心当たりのある人は大越先生へ。"
    ],
    "subject": "学校",
    "thread": "82回生",
    "poster": "大越佳子",
    "posted": "10/12",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkwNDg1MDA1Nzk3",
    "hasLink": true
  },
  {
    "id": "representatives-oct16",
    "title": "代表委員会【学校閉鎖・振替未定】",
    "dateLabel": "学校閉鎖のため当初予定なし・振替未定",
    "cat": "no",
    "details": [
      "10/15〜17の学校閉鎖により、以下の当初の登校・対面実施予定は適用しない。振替日程は未発表。",
      "放課後に代表委員会を実施。"
    ],
    "subject": "学校",
    "thread": "82回生",
    "poster": "山本昂宏",
    "posted": "10/12",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkwNDgxOTUyMDYx"
  },
  {
    "id": "eng-unit7-retest-oct15",
    "title": "英語Unit7 再試・欠席者対応【学校閉鎖・振替未定】",
    "dateLabel": "学校閉鎖のため当初予定なし・振替未定",
    "cat": "no",
    "details": [
      "10/15〜17の学校閉鎖により、以下の当初の登校・対面実施予定は適用しない。振替日程は未発表。",
      "1・2・3組はClassroomで返却されたUnit Testを確認。",
      "全クラス9点以下の人は10/15 13:00にLL教室で再試。",
      "欠席で未受験の人は10/12終礼後に校務センターへ。"
    ],
    "subject": "英語",
    "thread": "82回生",
    "poster": "本木綾子",
    "posted": "10/12",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkwNDY2NjEwODYw"
  },
  {
    "id": "health-news-oct12",
    "cat": "no",
    "subject": "学校",
    "title": "保健だよりNo.4",
    "details": [
      "気象病・ドライアイ・サプリメント・秋を元気に過ごすために・保健室より。"
    ],
    "thread": "82回生",
    "poster": "西田早苗",
    "posted": "10/12",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODkwNDgwNzUxODQz/details"
  },
  {
    "id": "eng-unit7-answers-oct12",
    "cat": "no",
    "subject": "英語",
    "title": "Unit7 テスト模範解答",
    "details": [],
    "thread": "英語",
    "poster": "平岡裕子",
    "posted": "10/12",
    "url": "https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/m/ODkwNDkwODk0MzE5/details"
  },
  {
    "cat": "no",
    "subject": "学校",
    "thread": "82回生",
    "posted": "10/15",
    "id": "festival-committee-oct15",
    "dateLabel": "学校閉鎖のため当初予定なし・振替未定",
    "title": "十月祭行事委員会【学校閉鎖・振替未定】",
    "details": [
      "10/15〜17の学校閉鎖により、以下の当初の登校・対面実施予定は適用しない。振替日程は未発表。",
      "当初の案内：放課後、202教室。iPadを持参。"
    ],
    "poster": "中尾有子",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkwNDg5ODE0NDgy"
  },
  {
    "id": "ginga-loilo-oct15",
    "title": "『銀河鉄道の夜』プリントをロイロ配信",
    "dateLabel": "家庭学習用",
    "details": [
      "プリント⑴・⑵をロイロノートに配信。学校に置いてきた人は配信されたプリントを見る。"
    ],
    "cat": "no",
    "subject": "国語",
    "thread": "82回生",
    "poster": "鈴木秀一",
    "posted": "10/15",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkyMjk2NDE0MDIy"
  },
  {
    "id": "momiji-visit-oct15",
    "title": "もみじ祭見学：事前予約が必要",
    "dateLabel": "10/30〜11/1【希望者・事前予約】",
    "details": [
      "見学可能日時：10/30(金)終礼後〜16:00、10/31(土)9:00〜16:00、11/1(日)9:00〜15:30（10/28配布資料で確認）。",
      "標準服（セーラー服）で参加。10/15配信フォームで事前予約し、自動返信メール（入場証）を印刷して持参。申込期限の記載なし。",
      "中学生は高校の生徒玄関で入場証を提出し、校舎外を回って中学校玄関で校内履きに履き替える。保護者は保護者証を持参し高校の生徒玄関から入場。",
      "写真・動画の撮影は高校生とその保護者のみ。中学生は撮影不可（10/28配布資料）。",
      "購入・大ホールの観覧は一般客を優先。荷物による席取り禁止。交通系IC等を事前チャージ（校内チャージ不可）。卒業生バザーは現金のみ。",
      "飲食は3G教室・3H前モール・食堂。持参弁当は201教室で。食べ歩き不可。"
    ],
    "cat": "no",
    "subject": "学校",
    "thread": "82回生",
    "posted": "10/15",
    "optional": true,
    "poster": "石井靖子",
    "hasLink": true,
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkxNzM3MjgyNTQy",
    "date": "2026-11-01"
  },
  {
    "id": "violin-audition-nov",
    "title": "バイオリン曲のピアノ伴奏オーディション",
    "dateLabel": "11/6・9予定（学年別日程は後日）",
    "details": [
      "配布済みの伴奏譜を使って練習し受験。",
      "11/6昼休み、11/9昼休み・放課後を学年で分けて実施予定。1年生の確定枠は未発表。"
    ],
    "cat": "no",
    "subject": "音楽",
    "thread": "82回生",
    "posted": "10/15",
    "poster": "矢沢まどか",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkwNTEzNjY2NTQx",
    "optional": true
  },
  {
    "id": "writing-course-cancel",
    "title": "英語ライティング講座は不成立",
    "dateLabel": "開講なし",
    "details": [
      "最低開講人数に達せず不成立。申込者は配付された手紙を確認。"
    ],
    "cat": "no",
    "subject": "英語",
    "thread": "82回生",
    "posted": "10/15",
    "poster": "中尾有子",
    "optional": true,
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkwNDg4OTE1NDQ4"
  },
  {
    "id": "home-absence-oct16",
    "cat": "no",
    "subject": "技術家庭",
    "title": "家庭科欠席者：プリントとスライドの確認",
    "dateLabel": "次回授業・テスト準備",
    "details": [
      "今週・先週の欠席者で、生成AI・食物No.1〜5のプリントがない人は次回授業で申し出る。",
      "ロイロの「欠席者用」へスライドを配信。テスト範囲のため、不明点は質問する。"
    ],
    "thread": "82回生",
    "poster": "菊池菜々世",
    "posted": "10/16",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkyMjkxNzIwNjIz"
  },
  {
    "id": "science1-midterm-oct30",
    "cat": "no",
    "title": "理科1分野：中間テスト範囲",
    "subject": "理科",
    "thread": "82回生",
    "poster": "松本珠希",
    "posted": "10/19",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODc0MDc1MjY1OTgx",
    "details": [
      "ガスバーナーの使い方（No.01）を再度範囲とする。",
      "プリントNo.11〜17と、それに準じた教科書・マイクリアのページ。気体・状態変化（蒸留を含む）。",
      "No.11は酸素・二酸化炭素・水素・窒素のみ。模範解答は資料箱に掲載。"
    ],
    "date": "2026-10-30",
    "dateLabel": "10/30(金) 理科1分野"
  },
  {
    "id": "math-more6-oct19",
    "cat": "no",
    "title": "比例反比例 もっと（６）",
    "subject": "数学",
    "thread": "数学",
    "poster": "山口朋子",
    "posted": "10/19",
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODkyNTg5NzY5MDU0/details",
    "details": []
  },
  {
    "id": "english-pbe4-oct19",
    "cat": "no",
    "title": "October 19, PBE4 新中解答",
    "subject": "英語",
    "thread": "英語",
    "poster": "本木綾子",
    "posted": "10/19",
    "url": "https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/m/ODkyNTc2NzM2ODg0/details",
    "details": []
  },
  {
    "id": "mail-QAJENwHOVQ",
    "cat": "no",
    "subject": "学校から",
    "title": "説明動画アンケート（ご意見・ご質問フォーム）",
    "details": [
      "新体制の説明動画への意見・質問を、メール内のアンケートフォームから送信する。",
      "土曜日の運用や文化祭など、検討中事項についても寄せられた意見を参考にする。",
      "質問への個別回答は行わず、FAQとして順次公開する。締切の記載なし。"
    ],
    "thread": "",
    "poster": "保護者向けメール",
    "posted": "10/19",
    "mail": true,
    "mailPageUrl": "https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/QAJENwHOVQ"
  },
  {
    "id": "mail-QAJEQD0QIZ",
    "cat": "no",
    "subject": "学校から",
    "title": "FAQについて",
    "details": [
      "新体制に関するFAQの閲覧用パスワードを通知。パスワードは保護者向けメール本文で確認する。"
    ],
    "thread": "",
    "poster": "保護者向けメール",
    "posted": "10/19",
    "mail": true,
    "mailPageUrl": "https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/QAJEQD0QIZ"
  },
  {
    "id": "mail-QAJDp3TXON",
    "cat": "no",
    "subject": "学校から",
    "title": "「中高一体化・一貫化の新たな体制作りについて」説明動画",
    "details": [
      "10/3の「続報2」で案内した保護者向け説明動画を配信。",
      "FAQも案内。閲覧用パスワードとご意見・ご質問フォームは別メールで通知。"
    ],
    "thread": "",
    "poster": "保護者向けメール",
    "posted": "10/19",
    "mail": true,
    "mailPageUrl": "https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/QAJDp3TXON",
    "mailUrl": "https://youtu.be/8jLflWptaZo"
  },
  {
    "id": "ramen-contest-nov30",
    "cat": "no",
    "title": "インスタントラーメン オリジナル料理コンテスト",
    "subject": "技術家庭",
    "thread": "82回生",
    "poster": "遠山弥生",
    "posted": "10/20",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODc0MDc5ODEyMjc1",
    "details": [
      "野菜モリモリ編。袋めん部門・カップめん部門があり、両部門や複数作品の応募も可。",
      "調理写真・レシピ・簡単なコメントをオンライン投稿する。JASマークの付いた即席めんを使用。",
      "応募締切は11/30(月)。"
    ],
    "optional": true,
    "date": "2026-11-30",
    "dateLabel": "11/30(月) 応募締切",
    "hasLink": true
  },
  {
    "id": "future-challenge-oct20",
    "cat": "hw",
    "title": "「ミライへの種まき」へチャレンジを報告",
    "subject": "学活・総合",
    "thread": "82回生",
    "poster": "國澤恒久",
    "posted": "10/20",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkzMjE3OTA3Nzkz",
    "details": [
      "自分のチャレンジを報告する。報告フォームは82回生Classroomの「授業」にある。"
    ],
    "dateLabel": "期限の記載なし"
  },
  {
    "id": "math-test-answers-oct20",
    "cat": "no",
    "title": "比例反比例小テスト解答",
    "subject": "数学",
    "thread": "数学",
    "poster": "山口朋子",
    "posted": "10/20",
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODc0MTI1Njk0OTI1/details",
    "details": []
  },
  {
    "id": "geography-europe2-oct20",
    "cat": "no",
    "title": "No.18～19「ヨーロッパ州」（後編）",
    "subject": "地理",
    "thread": "地理",
    "poster": "宮崎可奈子",
    "posted": "10/20",
    "url": "https://classroom.google.com/c/ODY1MzU4MzYwMzcx/m/ODc0MTMyNjUzMTQ4/details",
    "details": []
  },
  {
    "id": "geography-europe1-oct20",
    "cat": "no",
    "title": "No.13～17「ヨーロッパ州」（前編）",
    "subject": "地理",
    "thread": "地理",
    "poster": "宮崎可奈子",
    "posted": "10/20",
    "url": "https://classroom.google.com/c/ODY1MzU4MzYwMzcx/m/ODkzMjM5NDI1OTU1/details",
    "details": []
  },
  {
    "cat": "no",
    "posted": "10/21",
    "id": "english-midterm-words-oct28",
    "title": "英語：中間単語テスト範囲",
    "date": "2026-10-28",
    "dateLabel": "10/28(水) 11:40〜11:50",
    "details": [
      "30点・10分。Keyワーク p.108・124・138。"
    ],
    "subject": "英語",
    "thread": "英語",
    "poster": "本木綾子",
    "url": "https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/m/ODkzNDczNDI1MTg1/details"
  },
  {
    "cat": "no",
    "posted": "10/21",
    "id": "english-midterm-oct29",
    "title": "英語：2学期中間テスト範囲",
    "date": "2026-10-29",
    "dateLabel": "10/29(木) 9:40〜10:30",
    "details": [
      "教科書の試験は100点・50分。教科書 p.71〜101（Unit 6〜8）。",
      "Keyワーク p.102〜145（宿題ではない箇所も範囲）。",
      "新中問 第9・10・13章。授業で配られた文法プリント①〜⑨とユニットテスト。"
    ],
    "subject": "英語",
    "thread": "英語",
    "poster": "本木綾子",
    "url": "https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/m/ODkzNDczNDI1MTg1/details"
  },
  {
    "id": "history-midterm-oct28",
    "cat": "no",
    "title": "歴史：中間テスト範囲・試験時間変更",
    "subject": "社会",
    "thread": "82回生",
    "poster": "馬場友紀",
    "posted": "10/23",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk1MzkwOTY1MDQ2",
    "details": [
      "プリントNo.8〜11。スライド・おさらいプリントも確認する。",
      "テスト時間は35分から25分に変更。"
    ],
    "date": "2026-10-28",
    "dateLabel": "10/28(水) 中間テスト"
  },
  {
    "id": "kokugo-midterm-oct28",
    "cat": "no",
    "title": "国語（鈴木）：中間テスト範囲",
    "subject": "国語",
    "thread": "82回生",
    "poster": "鈴木秀一",
    "posted": "10/23",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk1NDI3OTM3MjU1",
    "details": [
      "「夏の庭」10章〜終わり（学習の手引き④の第10〜15章、プリント⑤）。",
      "「銀河鉄道の夜」1〜4章（プリント⑴・⑵）。",
      "漢字ステップ13〜18・力だめし3、百人一首13〜18。"
    ],
    "date": "2026-10-28",
    "dateLabel": "10/28(水) 中間テスト"
  },
  {
    "id": "math-print2-pass-oct28",
    "cat": "hw",
    "title": "授業プリント(2)：合格期限",
    "subject": "数学",
    "thread": "数学",
    "poster": "山口朋子",
    "posted": "10/23",
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/p/ODk1NDQzMTQ5OTI1",
    "details": [
      "比例反比例の授業プリント(2)は最終下校時刻までに合格すること。",
      "一度の再提出で合格できていない人が多いため、直前ではなく早めに提出。未提出者の初回提出は10/26。"
    ],
    "date": "2026-10-28",
    "dateLabel": "10/28(水) 最終下校まで"
  },
  {
    "id": "math-equation-scope-oct28",
    "cat": "no",
    "title": "数学：1次方程式の利用・中間テスト範囲",
    "subject": "数学",
    "thread": "数学",
    "poster": "山口朋子",
    "posted": "10/23",
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/p/ODk1NDQwMDkwMDgy",
    "details": [
      "教科書p.108〜120、p.262、p.277〜279。",
      "完成ノートp.13〜33・35〜37。授業プリント(1)、もっと(1)〜(4)、学力推移調査の大問5。"
    ],
    "date": "2026-10-28",
    "dateLabel": "10/28(水)"
  },
  {
    "id": "math-proportion-scope-oct30",
    "cat": "no",
    "title": "数学：比例反比例・中間テスト範囲",
    "subject": "数学",
    "thread": "数学",
    "poster": "山口朋子",
    "posted": "10/23",
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/p/ODk1NDQwMDkwMDgy",
    "details": [
      "教科書p.122〜147・154〜155、完成ノートp.48〜72。",
      "授業プリント(1)(2)、もっと(1)〜(7)、ワークシート(1)(2)。"
    ],
    "date": "2026-10-30",
    "dateLabel": "10/30(金)"
  },
  {
    "id": "math-graph-oct23",
    "cat": "no",
    "title": "グラフ用紙練習用【資料】",
    "subject": "数学",
    "thread": "数学",
    "poster": "山口朋子",
    "posted": "10/23",
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODk1NDQzMjY1MjYw/details",
    "details": []
  },
  {
    "id": "math-more7-oct23",
    "cat": "no",
    "title": "比例反比例 もっと（7）【資料】",
    "subject": "数学",
    "thread": "数学",
    "poster": "山口朋子",
    "posted": "10/23",
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODk1NDM3Mzg5OTI5/details",
    "details": [
      "プリントと解答PDFを配布。"
    ]
  },
  {
    "id": "math-print2-oct21",
    "cat": "no",
    "title": "比例反比例 授業プリント（2）【資料】",
    "subject": "数学",
    "thread": "数学",
    "poster": "山口朋子",
    "posted": "10/21",
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODc0MTcxMDM4MjAw/details",
    "details": []
  },
  {
    "id": "english-pre-midterm-oct22",
    "cat": "no",
    "title": "プレ2学期中間テスト解答【資料】",
    "subject": "英語",
    "thread": "英語",
    "poster": "磯崎亜紀子",
    "posted": "10/22",
    "url": "https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/m/ODkzNTExOTgxMTYw/details",
    "details": []
  },
  {
    "id": "prices-nov2026",
    "cat": "no",
    "title": "学校指定品：11/1・12/1・1/1の価格改定",
    "subject": "学校指定品",
    "thread": "82回生",
    "poster": "國澤恒久",
    "posted": "10/23",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODc0MjU4Nzc2MTE0/details",
    "details": [
      "税込価格。11/1から：水着フレンチセパレーツ上 S〜2L 5,000→5,100円、3L・4L 5,100→5,200円。",
      "11/1から：半袖シャツ3,920→4,500円、ジャージ上6,830→7,700円・下5,980→6,600円（各SS〜3L）。",
      "11/1から：クォーターパンツ140・150は3,580→3,800円、S〜3Lは3,740→4,100円。",
      "ユニチカ製ハーフパンツは在庫限りで3,740円据置（M・L・2L・3L、S在庫なし）。クォーターパンツと併用可。",
      "12/1から：体育館シューズ5,600→5,800円、グランドシューズ4,300→4,600円。",
      "2027/1/1から：スクールバッグ11,000→12,000円、通学用リュックサック12,600→13,700円。"
    ],
    "date": "2027-01-01",
    "dateLabel": "11/1・12/1・2027/1/1 段階改定"
  },
  {
    "id": "mail-QANBUdM3Il",
    "cat": "no",
    "date": "2026-10-31",
    "dateLabel": "10月中の注文は旧価格",
    "subject": "学校指定品",
    "title": "指定品価格改定：旧価格での注文・実業部営業日",
    "details": [
      "10/23終礼で桜楓会のお知らせを配布。PDFはClassroomで配信。",
      "10月中の注文は旧価格で対応。実業部営業日は10/26(月)・28(水)・30(金)、いずれも8:30〜13:30。",
      "改定は品目により11/1、12/1、2027/1/1から段階的に実施。"
    ],
    "thread": "",
    "poster": "保護者向けメール",
    "posted": "10/23",
    "mail": true,
    "mailPageUrl": "https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/QANBUdM3Il"
  },
  {
    "id": "tt-oct26",
    "cat": "no",
    "title": "10/26〜10/30の時間割【3組】",
    "subject": "時間割",
    "thread": "82回生",
    "poster": "松本珠希",
    "posted": "10/23",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODk1NDA2NTI5Nzky/details",
    "details": [
      "月曜：数学・社会・音楽・国語・英語・体育。火曜：道徳・総合・国語・社会・数学・体育。",
      "10/28(水)〜30(金)は中間テスト。各日の科目・時刻は試験日程に掲載。"
    ],
    "date": "2026-10-30",
    "dateLabel": "10/26(月)〜10/30(金)"
  },
  {
    "id": "bball-meeting-oct30",
    "cat": "no",
    "date": "2026-10-30",
    "dateLabel": "10/30(金) 実施・時刻確認待ち",
    "subject": "部活",
    "title": "バスケ：ミーティングの実施は確認待ち",
    "details": [
      "10/24にはテスト最終日のミーティングを予定し、各学年の試験終了後に時刻を相談すると案内。",
      "10/28に10/30の練習中止が発表されたが、ミーティングの扱いは明記なし。実施・時刻・場所は確認待ち。"
    ],
    "thread": "バスケ",
    "poster": "押切衣舞",
    "posted": "10/24",
    "url": "https://classroom.google.com/c/MzI3NTczNzQyMTQy/p/ODc0MzE1MDUyNTMz"
  },
  {
    "id": "english-unit8-answers-oct26",
    "cat": "no",
    "title": "Unit 8 test 解答【資料】",
    "subject": "英語",
    "thread": "英語",
    "poster": "本木綾子",
    "posted": "10/26",
    "url": "https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/m/ODc0MjY2NjgzNTEz/details",
    "details": []
  },
  {
    "thread": "82回生",
    "posted": "10/26",
    "id": "tt-change-oct27",
    "cat": "no",
    "title": "10/27(火) 3組の時間割変更",
    "subject": "時間割",
    "poster": "松本珠希",
    "date": "2026-10-27",
    "dateLabel": "10/27(火)",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODk1NzI3NDkzMTM0/details",
    "details": [
      "1限 国語（鈴木・HR）、2限 総合（担任・HR）、3〜4限 理科（松本・理科A）、5限 社会（馬場・HR）、6限 保健（石井・HR）。",
      "体育は別の連絡により保健へ変更。今までのプリントと教科書を持参。"
    ]
  },
  {
    "thread": "82回生",
    "posted": "10/26",
    "id": "health-class-oct27",
    "cat": "no",
    "title": "10/27の体育は保健に変更",
    "subject": "保健体育",
    "poster": "石井靖子",
    "date": "2026-10-27",
    "dateLabel": "10/27(火) 6限",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk1NzE1MDM0MTA3",
    "details": [
      "1・2・3組対象。今までのプリントと教科書を持参。"
    ]
  },
  {
    "thread": "82回生",
    "posted": "11/2",
    "id": "science-rulers-oct26",
    "cat": "no",
    "title": "理科1：三角定規2枚・分度器を準備",
    "subject": "理科",
    "poster": "松本珠希",
    "dateLabel": "中間テスト後〜期末テスト",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk3MDE4NDE2OTQy",
    "details": [
      "次回授業から分度器・三角定規2枚を持参。期末テストでも使用するため、持っていない人は購入。",
      "しばらく割烹着・保護メガネは不要。"
    ]
  },
  {
    "thread": "82回生",
    "posted": "10/26",
    "id": "embroidery-kit-oct26",
    "cat": "hw",
    "title": "刺しゅうキット未提出者は至急提出",
    "subject": "家庭科",
    "poster": "菊池菜々世",
    "dateLabel": "至急",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODc0MjY3MTU2Nzc4",
    "details": [
      "未完成の場合も含めて提出する。11月末の授業で使用。"
    ]
  },
  {
    "thread": "82回生",
    "posted": "10/30",
    "id": "chorus-accompanist-oct26",
    "cat": "no",
    "title": "音楽会「春の声」合唱伴奏者を追加募集",
    "subject": "音楽",
    "poster": "阿佐美優子",
    "optional": true,
    "dateLabel": "10/30まで",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk2MjQ0MDcwNTMx",
    "details": [
      "「春の声」の追加伴奏希望者は10/30中に申し出る。",
      "オーディション希望者には本日ロイロで時刻を通知。届いていない人は申し出る。"
    ],
    "date": "2026-10-30"
  },
  {
    "thread": "英語",
    "posted": "10/26",
    "id": "english-class-answers-oct26",
    "cat": "no",
    "title": "10/26 英語授業の解答",
    "subject": "英語",
    "poster": "平岡裕子",
    "url": "https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/p/ODk1NzQ4MTY1NzA5",
    "hasLink": true,
    "details": []
  },
  {
    "thread": "82回生",
    "posted": "10/27",
    "id": "kanji6-answers-oct27",
    "cat": "no",
    "title": "漢字テスト⑹の解答をロイロ資料箱に掲載",
    "subject": "国語",
    "poster": "鈴木秀一",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk1OTg5MDUxODQ0",
    "details": [
      "先週実施したテストの解答を、ロイロノートの各クラス専用資料箱で確認する。"
    ]
  },
  {
    "thread": "82回生",
    "posted": "10/27",
    "id": "violin-audition-nov9",
    "cat": "no",
    "title": "音楽会バイオリン曲・ピアノ伴奏オーディション【奇数クラス】",
    "subject": "音楽",
    "poster": "矢沢まどか",
    "date": "2026-11-09",
    "dateLabel": "11/9 12:40〜（曜日要確認）",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk1OTY4NTM2Mjgz",
    "details": [
      "1年生奇数クラスの受験者は11/9 12:40〜、声楽器楽室前に集合。",
      "近隣のピアノが空いていれば音出しをして待ってよい。",
      "原文は「11月9日(金)」だが、2026年11月9日は月曜日。日付と曜日の不一致は先生に確認。"
    ],
    "note": "原文の日付・曜日が不一致（11/9は月曜日）。"
  },
  {
    "thread": "82回生",
    "posted": "10/27",
    "id": "music-score-resubmit-oct27",
    "cat": "hw",
    "title": "楽譜：Check印がない人は次の授業で再提出",
    "subject": "音楽",
    "poster": "阿佐美優子",
    "dateLabel": "次の音楽の授業",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk2MDE3ODQ0MTYx",
    "details": [
      "1・2・3組対象。表紙右下のCheck印を確認する。",
      "印がない人はマスキングテープや記名を含めて整え、次の授業で再提出。"
    ]
  },
  {
    "thread": "地理",
    "posted": "10/27",
    "id": "geography20-oct27",
    "cat": "no",
    "title": "地理No.20「ヨーロッパ州」・おさらい問題",
    "subject": "社会",
    "poster": "宮崎可奈子",
    "url": "https://classroom.google.com/c/ODY1MzU4MzYwMzcx/m/ODk2MDAxNjU5Mjk4/details",
    "details": [
      "最後の授業部分のおさらい問題も配信。授業の復習をしてテストに備える。"
    ]
  },
  {
    "thread": "",
    "posted": "10/27",
    "id": "mail-QARCwDjIrS",
    "cat": "no",
    "title": "9月の学力推移調査：結果表・数学答案を配布",
    "subject": "学校",
    "poster": "保護者向けメール",
    "mail": true,
    "mailPageUrl": "https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/QARCwDjIrS",
    "details": [
      "10/27の終礼で結果表と数学の答案を配布。家庭でも振り返りの時間を取る。",
      "学校で実施しなかった教科の問題冊子（9月配布）も家庭で活用する。次回は1月実施予定。"
    ]
  },
  {
    "thread": "82回生",
    "posted": "10/28",
    "id": "study-commons-oct28-29",
    "cat": "no",
    "title": "10/28 スタディコモンズの場所・時間変更",
    "date": "2026-10-28",
    "dateLabel": "10/28(水) 13:00〜16:00",
    "subject": "学習",
    "poster": "國澤恒久",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk2MjQxNjY1NzM3",
    "details": [
      "10/28はオープンスペースが使用できないためLL・401・402で実施。",
      "10/29は新しい連絡により403・404・405へ変更。"
    ]
  },
  {
    "thread": "82回生",
    "posted": "10/28",
    "id": "momiji-preview-oct30",
    "cat": "no",
    "title": "10/30 もみじ祭内覧：最終下校16時",
    "date": "2026-10-30",
    "dateLabel": "10/30(金) 最終下校16:00",
    "subject": "学校",
    "optional": true,
    "poster": "山口朋子",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk1NzMyMDg0MzA4",
    "details": [
      "10/30(金)は終礼後〜16:00に見学可能。保護者に必ず伝え、貴重品・荷物をすべて持参して16時までに下校。",
      "内覧日の大ホール：Voice Actors 9:15〜9:52、BRASS BAND 9:53〜10:21、chorus♪ 10:22〜10:51、String Orchestra 10:52〜11:24、Ms.Freesia 11:25〜11:52。",
      "Baton twirling 11:53〜12:39、MUSICAL 12:40〜13:45、OH*TAKARAZUKA 13:46〜14:46、Magical Dream 14:47〜15:30。中学生の見学は終礼後から。"
    ],
    "hasLink": true
  },
  {
    "id": "bball-cancel-oct30",
    "cat": "no",
    "date": "2026-10-30",
    "dateLabel": "10/30(金) 練習中止",
    "subject": "部活",
    "title": "バスケ：10/30の練習中止",
    "details": [
      "もみじ祭の内覧等で体育館が使用できないため、10/30の練習はなし。",
      "月間表の昼食持参・15:30までの練習予定は取り消し。ミーティングについては別途確認待ち。"
    ],
    "thread": "バスケ",
    "poster": "山本昂宏",
    "posted": "10/28",
    "url": "https://classroom.google.com/c/MzI3NTczNzQyMTQy/p/ODk2MjYyOTU5OTIz"
  },
  {
    "cat": "no",
    "subject": "学校",
    "thread": "",
    "poster": "保護者向けメール",
    "posted": "10/29",
    "mail": true,
    "mailPageUrl": "https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/QASJua4MW7",
    "mailUrl": "https://object-storage.c3j1.conoha.io/v1/AUTH_adf35b4d7a594dd89ae73ed67cfc1169/jwu-j-net/QASJuZBf0n",
    "id": "mail-QASJua4MW7",
    "title": "中学PTAだより第2号：実行委員会報告",
    "details": [
      "10/24開催の第2回PTA実行委員会の報告。各部の活動、学校・各学年からの報告を掲載。",
      "中高一貫教育の制度変更について、PTAから保護者の意見を伝え、情報発信の促進と生徒・保護者との対話機会を要請。",
      "Study Commonsは平常時30〜50人、テスト前は100人超が利用。配置等を改善中。個人欠席時の授業補完は各教科担当へ相談。",
      "2027/1/16の能楽鑑賞会（国立能楽堂）を準備中。生徒向け事前講義を予定。",
      "PTA役員の今後の予定：11/24私立中高振興大会、12/1 PTA連合会。2027/2/27 PTA委員総会、3/1各部会計報告、3/13決算・予算打合せ。"
    ]
  },
  {
    "cat": "no",
    "subject": "学校",
    "thread": "",
    "poster": "保護者向けメール",
    "posted": "10/29",
    "mail": true,
    "mailPageUrl": "https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/QASJua4MW7",
    "mailUrl": "https://object-storage.c3j1.conoha.io/v1/AUTH_adf35b4d7a594dd89ae73ed67cfc1169/jwu-j-net/QASJuZBf0n",
    "id": "class-observation-nov5-11",
    "title": "授業参観週間",
    "date": "2026-11-11",
    "dateLabel": "11/5(木)〜11/11(水)",
    "details": [
      "授業中の様子・勉強の進め方・授業の聞き方を参観し、家庭でも話し合う。",
      "参観後はGoogleフォームのアンケートで感想を寄せる。具体的な受付時間は本資料に記載なし。",
      "11/3配信の変更済み時間割と参観不可時間は「授業参観週間：変更済み時間割」の連絡を参照。"
    ]
  },
  {
    "cat": "no",
    "subject": "学校",
    "thread": "",
    "poster": "保護者向けメール",
    "posted": "10/29",
    "mail": true,
    "mailPageUrl": "https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/QASJua4MW7",
    "mailUrl": "https://object-storage.c3j1.conoha.io/v1/AUTH_adf35b4d7a594dd89ae73ed67cfc1169/jwu-j-net/QASJuZBf0n",
    "id": "winter-school-hours-nov2026",
    "title": "テスト明けの11月から冬時間授業",
    "dateLabel": "テスト明け・11月から",
    "details": [
      "11月から冬時間の授業時間割になる。日暮れが早くなるため、下校時に注意。",
      "具体的な授業・下校時刻は本資料に記載なし。時刻の確定案内を待って時間割へ反映する。"
    ]
  },
  {
    "id": "study-commons-oct29",
    "cat": "no",
    "date": "2026-10-29",
    "dateLabel": "10/29(木) 13:00〜16:00",
    "title": "本日のスタディコモンズ：403・404・405へ変更",
    "subject": "学習",
    "thread": "82回生",
    "poster": "國澤恒久",
    "posted": "10/29",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk2NDc0NTUyMzIw",
    "details": [
      "403はサイレント、404・405はコラボ。人数によって変更あり。",
      "昼食は13:00までに済ませる。食堂利用は最終下校時刻まで。",
      "最終下校時刻以降、1年生は406で待機。最終下校時刻自体は本投稿に記載なし。"
    ]
  },
  {
    "id": "math-no5-oct29",
    "cat": "hw",
    "date": "2026-10-29",
    "dateLabel": "10/29(木) 20:00 合格期限",
    "title": "比例反比例抜粋No.5：20時までに合格",
    "subject": "数学",
    "thread": "82回生",
    "poster": "山口朋子",
    "posted": "10/29",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk2NDgxNjI0NDM0",
    "details": [
      "再提出が一度で合格にならない場合もあるため、早めに提出する。",
      "期限までに終わらなかった人は10/30のテスト後に残って取り組む。終了時刻・教室は未発表。"
    ]
  },
  {
    "id": "english-work-oct30",
    "cat": "hw",
    "date": "2026-10-30",
    "dateLabel": "10/30(金) 放課後",
    "title": "英語新中問：未提出・再提出者は学校で完了して下校",
    "subject": "英語",
    "thread": "82回生",
    "poster": "本木綾子",
    "posted": "10/29",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk2NTIwOTgzMzA1",
    "details": [
      "未提出・再提出のものがある人は10/30放課後に学校で終わらせてから帰る。",
      "新中問題集を持参する。教室・終了時刻は未発表。"
    ]
  },
  {
    "cat": "no",
    "posted": "10/30",
    "id": "math-tools-nov2026",
    "title": "数学：コンパス・分度器機能のない定規を準備",
    "dateLabel": "11月第2週頃から",
    "subject": "数学",
    "thread": "数学",
    "poster": "森本奈央",
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/p/ODg3NTAwMDg0NDg1",
    "details": [
      "作図の授業・自宅の宿題でコンパスを毎回使用。学校用・自宅用を用意するか、常に鞄へ。",
      "鉛筆をこまめに削り、コンパスのネジを締めて半径が動かないようにする。シャープペン型も可。",
      "テスト用定規は直線だけを引けるもの。分度器機能付きは禁止。期末テストでコンパスの貸出はない。"
    ]
  },
  {
    "cat": "no",
    "posted": "10/30",
    "id": "kokugo-debate-nov2026",
    "title": "来週の国語W：マイクロディベート",
    "dateLabel": "11/2 4限・開始5分前着席",
    "subject": "国語",
    "thread": "82回生",
    "poster": "西出春菜",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk2MDEwMTY1ODIy",
    "details": [
      "11/2の4限にマイクロディベート。教室移動をせずHRで待機。机の移動等の準備があるため、開始5分前に着席。"
    ],
    "date": "2026-11-02"
  },
  {
    "cat": "no",
    "posted": "11/19",
    "id": "bsched-nov-dec",
    "title": "バスケ11〜12月予定表・冬休み参考予定",
    "date": "2027-01-07",
    "dateLabel": "11月〜1/7（冬休みは参考予定）",
    "subject": "部活",
    "thread": "バスケ",
    "poster": "山本昂宏",
    "url": "https://classroom.google.com/c/MzI3NTczNzQyMTQy/p/ODkxNDI0NjY3OTEw",
    "details": [
      "11/14は午前8:30〜12:00・第2体育館へ変更。11/8は午前練習試合（未定）、午後自主練も未確定。11/21は第3体育館で午後練習に確定（時間記載なし）。",
      "12/4はテスト後の午後練習・昼食持参。12/5は終日練習。12/11は「練習なし？」で未確定。",
      "冬休み活動は参考予定。スキー教室期間12/21〜24は練習できないため、それ以外に集中。",
      "12/19午前、12/25・28・29と1/4〜7は終日練習の参考予定。12/28午前はバレー部合同練習。"
    ]
  },
  {
    "id": "bball-afternoon-practice-nov21",
    "cat": "no",
    "subject": "部活",
    "thread": "バスケ",
    "poster": "山本昂宏",
    "posted": "11/19",
    "title": "バスケ：11/21(土) 午後練習に確定",
    "date": "2026-11-21",
    "dateLabel": "11/21(土) 午後・第3体育館",
    "details": ["正式に午後練習へ変更。開始・終了時刻は記載なし。"],
    "url": "https://classroom.google.com/c/MzI3NTczNzQyMTQy/p/ODkxNDI0NjY3OTEw"
  },
  {
    "id": "korea-winter2026",
    "cat": "no",
    "optional": true,
    "date": "2026-11-17",
    "dateLabel": "1次申込11/17まで・研修12/24〜30",
    "subject": "国際交流",
    "title": "冬休みの韓国研修（学外・希望者）",
    "thread": "82回生",
    "poster": "國澤恒久",
    "posted": "10/30",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODk2MDM4MjY4NjU3/details",
    "details": [
      "学校主催ではない学外研修。中1〜高3対象、12/24〜30に韓国のヤンピョンキャンパスで実施。",
      "1次申込は11/17まで。残席がある場合のみ11/18〜12/15に2次募集。",
      "研修費用43万円（燃油サーチャージ等別）。1次申込は1万5千円割引。募集30名・最少催行15名。",
      "主催者案内：https://www.ai2010.net/global-camp-in-korea-winter"
    ]
  },
  {
    "id": "moire-oct30",
    "cat": "no",
    "subject": "学校",
    "thread": "82回生",
    "poster": "西田早苗",
    "posted": "10/30",
    "title": "モアレ検査結果・二次検査案内",
    "details": [
      "二次検査が必要な人・次年度検査の指示がある人には担任から通知。通知がない人は異常なし。健康手帳を確認。",
      "医療機関受診後は保健室へ連絡。二次検査の日程が合わない場合は東京都予防医学協会へ直接相談。",
      "検査費は予納金から支出。未検査者には返金あり。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk2MDA4NDk3ODY1",
    "dateLabel": "通知・健康手帳を確認"
  },
  {
    "id": "gardening-oct30",
    "cat": "no",
    "subject": "学校",
    "thread": "82回生",
    "poster": "阿佐美優子",
    "posted": "10/30",
    "title": "生活部園芸係：作業集合",
    "details": [
      "12:20に必要なものを持って国語メディアへ集合。参加できない場合は必ず代理を立てる。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk2MjQ0MDIyMDk2",
    "date": "2026-10-30",
    "dateLabel": "10/30 12:20"
  },
  {
    "id": "umbrellas-oct30",
    "cat": "no",
    "subject": "学校",
    "thread": "82回生",
    "poster": "西出春菜",
    "posted": "10/30",
    "title": "生活部：回収した傘について",
    "details": [
      "置きっぱなしの傘を回収。傘がほしい人は生活部の西出先生へ声をかける。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODgzMTcyMzk3OTk2",
    "dateLabel": "当面の間"
  },
  {
    "id": "commons-nov2026",
    "cat": "no",
    "subject": "学校",
    "thread": "82回生",
    "poster": "國澤恒久",
    "posted": "10/30",
    "title": "11月スタディコモンズ：冬時間15:30〜18:30",
    "details": [
      "通常開室は15:30〜18:30。11/30のみ12:30〜18:30。",
      "開室日は11/2・4〜6・9〜13・16・19・20・24〜27・30。11/3・17・18・23は開室予定なし。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODk2Mjk2NDYxNzIy/details",
    "date": "2026-11-30",
    "dateLabel": "11月・11/30は12:30開始"
  },
  {
    "id": "timetable-nov2",
    "cat": "no",
    "subject": "学校",
    "thread": "82回生",
    "poster": "松本珠希",
    "posted": "10/30",
    "title": "11/2〜6の時間割",
    "details": [
      "11/3は文化の日で授業なし。11/5の5・6限は英語劇公演。",
      "11/2の4限は国語Wのマイクロディベート。教室移動なし、開始5分前着席。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODkwNjkwMTk5MDQy/details",
    "date": "2026-11-06",
    "dateLabel": "11/2〜6"
  },
  {
    "id": "mail-QAUG6knBnr",
    "cat": "no",
    "optional": true,
    "subject": "行事",
    "date": "2027-01-17",
    "dateLabel": "1/17 (日)・申込12/20まで",
    "title": "西生田キャンパス・里山保全活動",
    "details": [
      "2027/1/17（日）9:30に中高グラウンド入口集合。活動10:00〜11:45、12:30頃解散。雨天中止・予備日なし。",
      "水田記念公園周辺の下草刈り・落ち葉かきと、中高グラウンドで焼き芋作り。",
      "附属校園（卒業生含む）の保護者、生徒・児童・家族（小4以上）対象。小3以下同伴時の安全確保は保護者が行う。",
      "作業しやすい服装・靴。更衣室なし。保護者証、軍手、飲み物、タオル、お手拭きを持参。使い慣れた道具・焼き芋持ち帰り袋は任意。",
      "12/20までに申込：https://forms.cloud.microsoft/r/3H60LiV4ss"
    ],
    "thread": "",
    "poster": "保護者向けメール",
    "posted": "10/31",
    "mail": true,
    "mailPageUrl": "https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/QAUG6knBnr",
    "mailUrl": "https://object-storage.c3j1.conoha.io/v1/AUTH_adf35b4d7a594dd89ae73ed67cfc1169/jwu-j-net/QAUG6jEuYO"
  },
  {
    "id": "english-past-nov10",
    "cat": "no",
    "subject": "英語",
    "title": "過去形不規則動詞テスト：be〜get",
    "date": "2026-11-10",
    "dateLabel": "11/10",
    "thread": "英語",
    "poster": "本木綾子",
    "posted": "11/2",
    "url": "https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/m/ODk2OTE4Mzk3MTk1/details",
    "details": [
      "Keyワークp.192。原形・過去形・意味を確認。範囲はbe〜get。"
    ]
  },
  {
    "id": "english-past-nov11",
    "cat": "no",
    "subject": "英語",
    "title": "過去形不規則動詞テスト：go〜say",
    "date": "2026-11-11",
    "dateLabel": "11/11",
    "thread": "英語",
    "poster": "本木綾子",
    "posted": "11/2",
    "url": "https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/m/ODk2OTE4Mzk3MTk1/details",
    "details": [
      "Keyワークp.192。原形・過去形・意味を確認。範囲はgo〜say。"
    ]
  },
  {
    "id": "english-past-nov17",
    "cat": "no",
    "subject": "英語",
    "title": "過去形不規則動詞テスト：see〜write",
    "date": "2026-11-17",
    "dateLabel": "11/17（曜日表記要確認）",
    "thread": "英語",
    "poster": "本木綾子",
    "posted": "11/2",
    "url": "https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/m/ODk2OTE4Mzk3MTk1/details",
    "details": [
      "Keyワークp.192。原形・過去形・意味を確認。範囲はsee〜write。",
      "原資料は11/17（月）と記載。2026年11/17は火曜日のため、日付・曜日を先生に確認。"
    ]
  },
  {
    "id": "english-past-nov26",
    "cat": "no",
    "subject": "英語",
    "title": "過去形不規則動詞テスト：全範囲",
    "date": "2026-11-26",
    "dateLabel": "11/26",
    "thread": "英語",
    "poster": "本木綾子",
    "posted": "11/2",
    "url": "https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/m/ODk2OTE4Mzk3MTk1/details",
    "details": [
      "Keyワークp.192。原形・過去形・意味を確認。範囲は全範囲。"
    ]
  },
  {
    "id": "somu-help-nov2",
    "cat": "no",
    "optional": true,
    "subject": "委員会",
    "title": "総務：11月の立ち番準備・アンケート集計の協力募集",
    "date": "2026-11-02",
    "dateLabel": "11/2 終礼・清掃後",
    "details": [
      "協力できる人は終礼・清掃後に自治会室へ。11月の立ち番準備とアンケート集計を手伝う。"
    ],
    "thread": "総務",
    "poster": "山本昂宏",
    "posted": "11/2",
    "url": "https://classroom.google.com/c/ODYxMzQ0NDY1OTgx/p/ODk3MDA2NTAyNDQ3"
  },
  {
    "id": "home-nov6",
    "cat": "hw",
    "subject": "家庭科",
    "dateLabel": "今週の授業・締切明記なし",
    "title": "混合だしwebカード提出・家庭科の持ち物",
    "thread": "82回生",
    "poster": "菊池菜々世",
    "posted": "11/2",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk1MzgyMDYyMTYw",
    "details": [
      "混合だしのサイトを1つ選び、ロイロ「混合だしwebカード(個人)」へwebカードを提出。締切は本文に明記なし。",
      "3組の授業は11/6の3・4限、図書室。iPad、ファイル（情報×調理実験No.3必須）、ライティングリテラシー、オレンジの教科書を持参。"
    ]
  },
  {
    "id": "library-nov2",
    "title": "図書委員会：読書会について",
    "details": [
      "終礼後15:30から数学メディア。約30分の予定。"
    ],
    "date": "2026-11-02",
    "dateLabel": "11/2 15:30〜約30分",
    "cat": "no",
    "subject": "学校",
    "thread": "82回生",
    "posted": "11/2",
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk3MDI0NDYxNzY0",
    "poster": "鈴木秀一"
  },
  {
    "id": "math-redo-nov4",
    "title": "方程式の利用：再試対象者のやり直し答案",
    "details": [
      "43点以下の再試対象者は11/4 20:00までにロイロへ提出。",
      "44点以上55点未満は再試・課題なし。復習する。"
    ],
    "date": "2026-11-04",
    "dateLabel": "11/4 20:00まで・再試対象者",
    "cat": "hw",
    "subject": "数学",
    "thread": "数学",
    "posted": "11/2",
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/p/ODk2NzY1MTM0Njk4",
    "poster": "森本奈央"
  },
  {
    "id": "math-retest-nov5",
    "title": "方程式の利用：再試・補習",
    "details": [
      "43点以下対象。11/5 8:10開始、3組はLL教室。遅刻厳禁。",
      "不合格の場合は11/5放課後に補習・再々試。他の予定より優先し、11/6放課後にも続く。"
    ],
    "date": "2026-11-05",
    "dateLabel": "11/5 8:10・LL教室",
    "cat": "no",
    "subject": "数学",
    "thread": "数学",
    "posted": "11/2",
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/p/ODk2NzY1MTM0Njk4",
    "poster": "森本奈央"
  },
  {
    "id": "english-words-answer-nov2",
    "title": "2学期中間：英語単語テスト解答",
    "details": [],
    "dateLabel": "復習用資料",
    "cat": "no",
    "subject": "英語",
    "thread": "英語",
    "posted": "11/2",
    "url": "https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/m/ODk2OTIwODQwNjA1/details",
    "poster": "本木綾子"
  },
  {
    "id": "bball-meeting-nov3",
    "title": "バスケ：新チームミーティング",
    "details": [
      "通常通り体育館へ集合して準備。8:30に教室へ移動して方針発表。教室名は未発表。"
    ],
    "date": "2026-11-03",
    "dateLabel": "11/3 8:30から",
    "cat": "no",
    "subject": "部活",
    "thread": "バスケ",
    "posted": "11/2",
    "url": "https://classroom.google.com/c/MzI3NTczNzQyMTQy/p/ODk3MDMyMzI5NjA4",
    "poster": "山本昂宏"
  },
  {
    "id": "math-proportion-more-nov2",
    "cat": "no",
    "subject": "数学",
    "thread": "数学",
    "poster": "山口朋子",
    "posted": "11/2",
    "title": "比例反比例の利用：もっと（1）",
    "dateLabel": "復習用資料",
    "details": [
      "問題と解答のPDFを掲載。"
    ],
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODk3MDQzMjU0MDIx/details"
  },
  {
    "id": "math-proportion-notes-nov2",
    "cat": "no",
    "subject": "数学",
    "thread": "数学",
    "poster": "山口朋子",
    "posted": "11/2",
    "title": "比例反比例の利用：完成ノート解答",
    "dateLabel": "復習用資料",
    "details": [
      "抜粋プリントと完成ノートの解答PDFを掲載。"
    ],
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODk3MDQzNjAzOTc1/details"
  },
  {
    "id": "mail-QB2CMC8c71",
    "cat": "no",
    "subject": "学校",
    "thread": "",
    "poster": "保護者向けメール",
    "posted": "11/2",
    "title": "中高一体化・一貫化：FAQを11月末までに更新予定",
    "dateLabel": "11月末までに更新予定",
    "details": [
      "説明動画のアンケート回答への御礼。寄せられた意見・質問を参考にFAQを更新予定。"
    ],
    "mail": true,
    "mailPageUrl": "https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/QB2CMC8c71"
  },
  {
    "id": "mail-QB3B7DT2f2",
    "cat": "no",
    "subject": "学校",
    "thread": "",
    "poster": "保護者向けメール",
    "posted": "11/3",
    "mail": true,
    "mailPageUrl": "https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/QB3B7DT2f2",
    "mailUrl": "https://object-storage.c3j1.conoha.io/v1/AUTH_adf35b4d7a594dd89ae73ed67cfc1169/jwu-j-net/QB3B7CGAlL",
    "title": "授業参観週間：変更済み時間割・英語劇の保護者観劇",
    "date": "2026-11-11",
    "dateLabel": "11/5(木)〜11/11(水)",
    "details": [
      "11/5の5・6限はオーストラリアの劇団による英語劇。観劇希望の保護者は当日現金500円を用意（なるべく釣銭なし）。",
      "3組の11/5：2限理科は前半30分、3限国語は全時間、4限数学は前半10分がテスト返却のため参観不可。",
      "11/6の3組：1限英会話は1〜20番がLL、21〜42番が400。6限数学は1〜21番が数学メディア、22〜42番がHR。",
      "11/9の3組は1限数学・2限社会・3限音楽・4限国語W・5限英語・6限体育。2限社会は前半25分、6限水泳実技テストは参観不可。英語は1〜21番がHR以外、22〜42番がHR。",
      "11/10の3組は1限道徳・2限理科・3限国語・4限社会・5限体育・6限英語。3限国語は全時間、4限社会は前半25分が参観不可。",
      "11/11の3組は1限理科・2限英語・3限数学・4限音楽・5〜6限美術。"
    ]
  },
  {
    "id": "english-play-nov5",
    "cat": "no",
    "subject": "英語",
    "thread": "82回生",
    "poster": "本木綾子",
    "posted": "11/4",
    "title": "英語劇鑑賞：集合時刻と準備",
    "date": "2026-11-05",
    "dateLabel": "11/5(木) 5・6限",
    "details": [
      "出演者は12:45に大ホールへ集合。",
      "それ以外は13:00に教室前で名簿順に並び、大ホールへ移動開始。",
      "英語で質問を考えてくる。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk3NTAyNzE1NzIy"
  },
  {
    "id": "shop-nov2026",
    "cat": "no",
    "subject": "全体",
    "thread": "82回生",
    "poster": "宮地潤子",
    "posted": "11/4",
    "title": "実業部開室日程（11月）",
    "date": "2026-11-30",
    "dateLabel": "11月の開室日程",
    "details": [
      "開室日は11/4・6・9・11・13・16・18・20・25・27・30、いずれも8:30〜13:30。",
      "通学靴（牛革ローファー）の見本あり。商品の交換は事前連絡のうえ、購入時の状態・レシート付きで7営業日以内に持参。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODk3MDY3NjU0NzA5/details"
  },
  {
    "id": "bibliotalk-nov9",
    "cat": "no",
    "subject": "図書",
    "thread": "82回生",
    "poster": "久保文香",
    "posted": "11/5",
    "optional": true,
    "title": "ビブリオトーク：参加者募集",
    "date": "2026-11-09",
    "dateLabel": "11/9(月) 放課後",
    "details": [
      "発表する人は本を持ち、15:45に図書室の閲覧席へ集合。",
      "聞くだけの人は15:50に図書室の閲覧席へ。途中出入り自由。しおりも配布中。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk3Nzc5MzE0MTQy"
  },
  {
    "id": "japanese-opinion-essay-nov5",
    "cat": "hw",
    "subject": "国語",
    "thread": "82回生",
    "poster": "西出春菜",
    "posted": "11/5",
    "optional": true,
    "title": "200字意見分④：添削希望者の提出",
    "dateLabel": "次回の国語授業まで・希望者",
    "details": [
      "200字意見分④は自由課題。添削を希望する場合は国語科研究室のトレイへ提出。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk3Nzc2MzEwNzc2"
  },
  {
    "id": "math-proportion-more-2-nov6",
    "cat": "no",
    "subject": "数学",
    "thread": "数学",
    "poster": "山口朋子",
    "posted": "11/6",
    "title": "比例反比例の利用：もっと（2）",
    "dateLabel": "復習用資料",
    "details": [
      "問題と解答のPDFを掲載。"
    ],
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODk4MDEwNDQ4MDIx/details"
  },
  {
    "id": "math-proportion-more-3-nov6",
    "cat": "no",
    "subject": "数学",
    "thread": "数学",
    "poster": "山口朋子",
    "posted": "11/6",
    "title": "比例反比例の利用：もっと（3）",
    "dateLabel": "復習用資料",
    "details": [
      "問題と解答のPDFを掲載。"
    ],
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODgzMjkwMDQzMDcy/details"
  },
  {
    "id": "mail-QB6CrV4Njg",
    "cat": "no",
    "subject": "学校",
    "thread": "",
    "poster": "保護者向けメール",
    "posted": "11/6",
    "mail": true,
    "mailPageUrl": "https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/QB6CrV4Njg",
    "mailUrl": "https://object-storage.c3j1.conoha.io/v1/AUTH_adf35b4d7a594dd89ae73ed67cfc1169/jwu-j-net/QB6CrVt6YE",
    "title": "冬用コート在庫：第2報",
    "dateLabel": "11/5時点",
    "details": [
      "11/4の案内後も注文があり、欠品・在庫僅少の商品が増加。現在生産中の商品は12月中旬の納品見込み。",
      "Pコート（B）はS・M・LLが在庫僅少、Lは在庫なし。ダッフルコートはS・LLが在庫僅少、Lは在庫なし。",
      "購入前に実業部へ必ず問い合わせ。掲載外の商品も在庫僅少となる場合があります。"
    ]
  },
  {
    "id": "math-makeup-nov10",
    "cat": "no",
    "subject": "数学",
    "thread": "82回生",
    "poster": "松本",
    "posted": "11/6",
    "optional": true,
    "title": "数学テスト未受験者：受験案内",
    "date": "2026-11-10",
    "dateLabel": "11/10(火) 昼休み・該当者",
    "details": [
      "未受験者は昼食後に体操服へ着替え、第2体育館へ集合。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk4MDIxNDE1ODI3"
  },
  {
    "id": "finland-exchange-jan15",
    "cat": "no",
    "subject": "国際交流",
    "thread": "82回生",
    "poster": "82回生",
    "posted": "11/17",
    "optional": true,
    "title": "日本・フィンランド オンライン文化交流会：満席",
    "date": "2027-01-15",
    "dateLabel": "受付終了（満席）",
    "details": [
      "定員20名に達したため、今年度の新規受付は終了。来年度に改めて実施予定。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk5OTEzNTI0MTI3"
  },
  {
    "id": "sailor-sales-nov10",
    "cat": "no",
    "subject": "学校",
    "thread": "82回生",
    "poster": "82回生",
    "posted": "11/6",
    "optional": true,
    "title": "セーラー服：出張販売",
    "date": "2026-11-10",
    "dateLabel": "11/10(火) 放課後",
    "details": [
      "学校事務室前中央の小会議室で実施。必要な人は利用する。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODgzMjkxMjg1NDEy"
  },
  {
    "id": "representatives-nov11",
    "cat": "no",
    "subject": "委員会",
    "thread": "82回生",
    "poster": "82回生",
    "posted": "11/6",
    "optional": true,
    "title": "代表委員会",
    "date": "2026-11-11",
    "dateLabel": "11/11(水) 放課後・南ホール・代表委員",
    "details": [
      "南ホールで15:40開始。代表委員は遅れないよう案内。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk4NTg3MzI0NzM2"
  },
  {
    "id": "family-web-card-nov13",
    "cat": "hw",
    "subject": "家庭科",
    "thread": "82回生",
    "poster": "82回生",
    "posted": "11/6",
    "title": "家庭科：webカード提出",
    "date": "2026-11-13",
    "dateLabel": "11/13(金)まで",
    "details": [
      "「出典ワークシート」と自分で調べたwebカードを、ロイロの「情報No.4→webカード(個人)」へ提出。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk4MDE0OTQ3ODY5"
  },
  {
    "id": "math-proportion-print1-nov6",
    "cat": "no",
    "subject": "数学",
    "thread": "数学",
    "poster": "山口朋子",
    "posted": "11/6",
    "title": "比例反比例の利用：授業プリント（1）",
    "dateLabel": "授業用資料",
    "details": [
      "問題プリントを掲載。"
    ],
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODk4MDA5MTYwNDQw/details"
  },
  {
    "id": "math-quiz-nov12",
    "cat": "hw",
    "subject": "数学",
    "thread": "数学",
    "poster": "森本奈央",
    "posted": "11/6",
    "title": "比例反比例の利用：小テスト",
    "date": "2026-11-12",
    "dateLabel": "11/12(木)",
    "details": [
      "範囲：教科書pp.148〜152・282〜283、完成ノートpp.73〜82、授業プリント（1）、もっと（1）〜（3）。"
    ],
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/p/ODk3ODEzMDE3MTAw"
  },
  {
    "id": "english-oc-listening-unit3-nov6",
    "cat": "no",
    "subject": "英語",
    "thread": "英語",
    "poster": "英語",
    "posted": "11/6",
    "title": "OC Class Unit 3：Listening Practice",
    "dateLabel": "家庭学習用資料",
    "details": [
      "p.29のListening Practiceは自宅でも音声を聞き、スクリプトを確認できる。"
    ],
    "url": "https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/p/ODk3NzY5MzIwODc4"
  },
  {
    "id": "somu-volunteer-nov10",
    "cat": "no",
    "subject": "学校",
    "thread": "総務",
    "poster": "菊池菜々世",
    "posted": "11/6",
    "optional": true,
    "title": "みのりの家：ボランティア企画",
    "date": "2026-11-10",
    "dateLabel": "11/10(火) 15:30・希望者",
    "details": [
      "放課後15:30から自治会室で、みのりの家で行うボランティアの企画を行う。",
      "詳細は総務から説明。興味のある人は参加。"
    ],
    "url": "https://classroom.google.com/c/ODYxMzQ0NDY1OTgx/p/ODk4NTYxMjg2NTc1"
  },
  {
    "id": "broadcast-morning-nov10",
    "cat": "no",
    "subject": "学校",
    "thread": "82回生",
    "poster": "押切衣舞",
    "posted": "11/9",
    "title": "放送朝礼",
    "date": "2026-11-10",
    "dateLabel": "11/10(火) 8:35までに着席",
    "details": [
      "明日は放送朝礼。8:35には着席する。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkwODQ0NzQzNzYw"
  },
  {
    "id": "home-economics-cooking-week-nov9",
    "cat": "no",
    "subject": "家庭科",
    "thread": "82回生",
    "poster": "菊池菜々世",
    "posted": "11/9",
    "title": "家庭科：今週の調理実習の準備",
    "dateLabel": "今週の家庭科",
    "details": [
      "持ち物：調理用割烹着、手拭きタオル、水筒、ボールペン、マスク。",
      "爪を切り、髪は束ねる。セーターは脱いでから調理室に入る。",
      "分注当番は当日8:00に、割烹着とタオルを持って調理室へ集合。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODgzMjkxMTQzNjU4"
  },
  {
    "id": "oc-class-nov10-preparation",
    "cat": "no",
    "subject": "英語",
    "thread": "82回生",
    "poster": "Matthew Collins",
    "posted": "11/9",
    "title": "OC Class：持ち物・教室",
    "date": "2026-11-10",
    "dateLabel": "11/10(火) OC Class（4・5・6組）",
    "details": [
      "持ち物：教科書、クリアファイル、iPad、筆箱。",
      "前半はLL、後半は400教室。"
    ],
    "url": "https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/p/ODk3NzkxNTE4MzAz"
  },
  {
    "id": "science-compass-next-class-nov9",
    "cat": "no",
    "subject": "理科",
    "thread": "82回生",
    "poster": "大越佳子",
    "posted": "11/9",
    "title": "理科2分野：コンパスを持参",
    "dateLabel": "次回の理科2分野授業",
    "details": [
      "全クラス、次回の授業にコンパスを持参。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkwOTA3NzMzOTk0"
  },
  {
    "id": "math-plane-figures-more1-nov9",
    "cat": "no",
    "subject": "数学",
    "thread": "数学",
    "poster": "森本奈央",
    "posted": "11/9",
    "title": "平面図形：もっと（1）",
    "dateLabel": "学習資料",
    "details": [
      "問題PDFと解答PDFを掲載。"
    ],
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODk3MjkwMTY3NTU5/details"
  },
  {
    "id": "math-plane-figures-notebook5-nov9",
    "cat": "no",
    "subject": "数学",
    "thread": "数学",
    "poster": "森本奈央",
    "posted": "11/9",
    "title": "完成ノート5章：平面図形 p.89〜115",
    "dateLabel": "学習資料",
    "details": [
      "抜粋問題PDFと解答PDFを掲載。"
    ],
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODk3MjkxODY5NTEz/details"
  },
  {
    "id": "lost-property-nov10",
    "cat": "no",
    "subject": "学校",
    "thread": "82回生",
    "poster": "西出春菜",
    "posted": "11/10",
    "title": "生活部：落とし物の確認",
    "date": "2026-11-30",
    "dateLabel": "11/30(月)まで（弁当）",
    "details": [
      "今週までの落とし物は、心当たりがあれば校務センターで受け取る。",
      "弁当は衛生上、11/30までに受け取らない場合は処分。",
      "細かい落とし物は自治会室前の落とし物棚を確認。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk4NTYxMjg2NTc1"
  },
  {
    "id": "entrance-supporters-briefing-nov12",
    "cat": "no",
    "subject": "学校",
    "thread": "82回生",
    "poster": "馬場友紀",
    "posted": "11/11",
    "optional": true,
    "title": "入試体験会サポーターズ：事前説明",
    "date": "2026-11-12",
    "dateLabel": "11/12(木) 12:40・理科C・申込者",
    "details": [
      "11/14の入試体験会広報サポーターズを対象に、当日の説明を実施。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk4ODMzODk5MTE2"
  },
  {
    "id": "math-compass-and-ruler-nov12",
    "cat": "no",
    "subject": "数学",
    "thread": "82回生",
    "poster": "森本奈央",
    "posted": "11/11",
    "title": "数学：コンパスと定規を持参",
    "date": "2026-11-12",
    "dateLabel": "11/12(木)から毎回の数学授業",
    "details": [
      "1〜3組は11/12から、コンパスと分度器機能のない定規が必須。",
      "自宅課題でもコンパスを使うため、学校・自宅の両方で使えるよう準備する。コンパス未使用の提出物は受け付けない。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk3MzAxNDAwNTY3"
  },
  {
    "id": "reading-circle-book-nov13",
    "cat": "no",
    "subject": "図書",
    "thread": "82回生",
    "poster": "鈴木秀一",
    "posted": "11/11",
    "title": "読書会の図書",
    "date": "2026-11-24",
    "dateLabel": "11/24(火) 読書会",
    "details": [
      "2学期の読書会の本は『あの花が咲く丘で君とまた会えたら』（汐見夏衛）。",
      "課題図書は予定より早く11/11に到着。読書会までの期間が短いため、返本は行わない。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkxMDc5MTM4NjQ3"
  },
  {
    "id": "culture-festival-briefing-nov16",
    "cat": "no",
    "subject": "学校",
    "thread": "82回生",
    "poster": "石井靖子",
    "posted": "11/11",
    "optional": true,
    "title": "2027年度文化祭説明会",
    "date": "2026-11-16",
    "dateLabel": "11/16(月) 15:40・南ホール・希望者",
    "details": [
      "2027年度文化祭について説明会を実施。先日のアンケート未回答者も参加可能。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODgzMzIxODMxNjUz"
  },
  {
    "id": "art-makeup-nov11",
    "cat": "no",
    "subject": "美術",
    "thread": "82回生",
    "poster": "芝咲耶子",
    "posted": "11/11",
    "title": "美術：補習期間",
    "dateLabel": "11/11放課後、11/12・16・17 朝・昼",
    "details": [
      "来週の授業までに版画の凹凸を貼り終えられない場合は、計画的に補習へ参加する。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk4NjAzOTE2Mjc5"
  },
  {
    "id": "math-plane-figures-more2-nov11",
    "cat": "no",
    "subject": "数学",
    "thread": "数学",
    "poster": "森本奈央",
    "posted": "11/11",
    "title": "平面図形：もっと（2）",
    "dateLabel": "学習資料",
    "details": [
      "問題PDFと解答PDFを掲載。"
    ],
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODk3MjkxOTc1NjIz/details"
  },
  {
    "id": "math-plane-figures-more3-nov16",
    "cat": "no",
    "subject": "数学",
    "thread": "数学",
    "poster": "森本奈央",
    "posted": "11/16",
    "title": "平面図形：もっと（3）",
    "dateLabel": "学習資料",
    "details": [
      "問題PDFと解答PDFを掲載。"
    ],
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODkxMDk2ODU3MzQ0/details"
  },
  {
    "id": "lost-property-ovoshi-nov11",
    "cat": "no",
    "subject": "学校",
    "thread": "82回生",
    "poster": "大越佳子",
    "posted": "11/11",
    "title": "落とし物",
    "dateLabel": "11/11(水) 掲載",
    "details": [
      "落とし物に関する案内を掲載。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk4ODQxNzE0MzU3"
  },
  {
    "id": "vocal-practical-test-nov11",
    "cat": "no",
    "subject": "音楽",
    "thread": "82回生",
    "poster": "阿佐美優子",
    "posted": "11/11",
    "optional": true,
    "title": "声楽実技テスト：行事委員への案内",
    "dateLabel": "組み合わせ表を配布済み",
    "details": [
      "音楽会行事委員は組み合わせ表を作成し、音楽科教員へ提出する。",
      "伴奏はロイロの資料箱で確認する。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkxMDg5NjI4NDk1"
  },
  {
    "id": "bball-new-team-policy-nov12",
    "cat": "no",
    "subject": "部活",
    "thread": "バスケ",
    "poster": "山本昂宏",
    "posted": "11/12",
    "title": "バスケ：2026年度新チーム方針",
    "dateLabel": "11/12(木) 掲載",
    "details": [
      "先日の練習前に説明した新チーム方針を投稿で共有。チーム目標のPDFが添付されています。"
    ],
    "url": "https://classroom.google.com/c/MzI3NTczNzQyMTQy/p/ODk4OTc1MjgwMjY5",
    "hasLink": true
  },
  {
    "id": "library-committee-reading-circle-nov13",
    "cat": "no",
    "subject": "図書",
    "thread": "82回生",
    "poster": "鈴木秀一",
    "posted": "11/12",
    "optional": true,
    "title": "図書委員会：読書会の打合せ",
    "date": "2026-11-13",
    "dateLabel": "11/13(金) 12:30・LL教室・図書委員",
    "details": [
      "読書会について委員会を実施。昼食を持参してLL教室へ集合。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk4OTkyOTA4ODU0"
  },
  {
    "id": "school-guide-photo-nov13",
    "cat": "no",
    "subject": "学校",
    "thread": "82回生",
    "poster": "馬場友紀",
    "posted": "11/12",
    "title": "学校案内用の写真撮影",
    "date": "2026-11-13",
    "dateLabel": "11/13(金) 授業中",
    "details": [
      "撮影中は机上の水筒・ペットボトル・未使用iPadをしまい、鞄のチャックを閉め、床に物を置かない。",
      "セーターを脱ぎ、名札を外して、整理整頓と身だしなみを整える。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk5MDExMzcyNDA1"
  },
  {
    "id": "mail-QBAGxtxRgT",
    "cat": "no",
    "subject": "学校",
    "thread": "",
    "poster": "保護者向けメール",
    "posted": "11/10",
    "mail": true,
    "mailPageUrl": "https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/QBAGxtxRgT",
    "mailUrl": "https://object-storage.c3j1.conoha.io/v1/AUTH_adf35b4d7a594dd89ae73ed67cfc1169/jwu-j-net/QBAGxtk7G2",
    "title": "音楽会のお知らせ",
    "date": "2026-12-12",
    "dateLabel": "12/12(土) 13:00開演（12:30開場）",
    "details": [
      "会場は西生田成瀬講堂。16:00頃の終演予定。午前中はリハーサルのため、11:45以降に来校する。",
      "講堂内は保護者席に限りがあるため、各家庭2名以内で来校。出演生徒の保護者を優先して案内。",
      "当日の写真・動画撮影は控える。DVD・ブルーレイ販売は後日案内。"
    ]
  },
  {
    "id": "bball-rookie-final-results-nov11",
    "cat": "no",
    "subject": "部活",
    "thread": "バスケ",
    "poster": "山本昂宏",
    "posted": "11/11",
    "title": "2026新人大会 最終結果【資料】",
    "dateLabel": "大会結果",
    "details": [
      "女子・男子のトーナメント最終結果PDFを配布。"
    ],
    "url": "https://classroom.google.com/c/MzI3NTczNzQyMTQy/m/ODk4ODAwNDMxNzI2/details"
  },
  {
    "id": "timetable-nov16",
    "cat": "no",
    "subject": "時間割",
    "thread": "82回生",
    "poster": "松本珠希",
    "posted": "11/13",
    "title": "11/16〜の週間時間割",
    "date": "2026-11-16",
    "dateLabel": "11/16(月)〜11/20(金)",
    "details": [
      "添付の週間時間割から、1年3組の予定を上部の時間割へ反映。",
      "11/18(水)は家庭学習日。11/19(木)4限は数学「平面図形」小テスト。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODk5MjE3NzQ3MjY3/details"
  },
  {
    "id": "peace-citizen-gathering-nov13",
    "cat": "no",
    "subject": "学校外行事",
    "thread": "82回生",
    "poster": "國澤恒久",
    "posted": "11/13",
    "optional": true,
    "title": "平和を語る市民のつどい",
    "dateLabel": "年度末まで申込可・希望者",
    "details": [
      "川崎市の行事案内を配布。興味がある人は國澤先生へ相談。",
      "昨年度は3年生が参加。申込みは年度末まで受け付ける。"
    ]
  },
  {
    "id": "math-plane-geometry-quiz-nov19",
    "cat": "hw",
    "subject": "数学",
    "thread": "数学",
    "poster": "山口朋子",
    "posted": "11/13",
    "title": "平面図形：小テスト範囲",
    "date": "2026-11-19",
    "dateLabel": "11/19(木)・1〜4組（3組対象）",
    "details": [
      "教科書pp.158〜180・186-1,3・187-1,3・284・285-4,5,7、完成ノートpp.89〜109。",
      "授業プリント(1)、もっと(1)〜(4)、抜粋No.1〜6の問41まで。図形をかく問題も同じものが出題される場合あり。",
      "分度器機能のない定規とコンパスを持参。"
    ],
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/p/ODk3MzAxNjc3OTgx"
  },
  {
    "id": "math-proportion-quiz-retest-nov16",
    "cat": "hw",
    "subject": "数学",
    "thread": "数学",
    "poster": "森本奈央",
    "posted": "11/16",
    "title": "比例反比例の利用：小テスト再試・提出案内",
    "dateLabel": "提出期限の記載を要確認",
    "details": [
      "9点以下の人は、11/17終礼配布予定のやり直しプリントを解き、丸付け直しの上でロイロへ提出。",
      "提出期限が11/16(月)20:00とも記載されており、配布日と矛盾するためClassroomの最新連絡を確認。",
      "再試①：11/17(火) 8:10〜（3組はLL教室）。",
      "再試②：11/19(木) 8:10〜（400教室）、再試③：同日終礼後（402）。"
    ],
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODk5NDMzNzgwNTcy/details"
  },
  {
    "id": "school-photo-nov17",
    "cat": "no",
    "subject": "学校",
    "thread": "82回生",
    "poster": "宮崎可奈子",
    "posted": "11/16",
    "title": "広報写真撮影：授業中の協力依頼",
    "date": "2026-11-17",
    "dateLabel": "11/17(火) 授業中",
    "details": [
      "机上の水筒・ペットボトル・未使用iPadをしまい、鞄のチャックを閉める。",
      "床に物を置かず、撮影中はセーターと名札を外して身だしなみを整える。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkxMjcyMTY2ODE4"
  },
  {
    "id": "loaned-instrument-51-nov16",
    "cat": "no",
    "subject": "音楽",
    "thread": "82回生",
    "poster": "矢沢まどか",
    "posted": "11/16",
    "title": "貸出楽器（51番）の確認依頼",
    "dateLabel": "該当者",
    "details": [
      "所在に心当たりがある人は、矢沢先生またはロイロのカードで連絡。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODgzNDgyNDUwOTMx"
  },
  {
    "id": "science-triangles-nov16",
    "cat": "hw",
    "subject": "理科2分野",
    "thread": "82回生",
    "poster": "大越佳子",
    "posted": "11/24",
    "title": "理科2分野：三角定規（2枚）を持参",
    "date": "2026-11-25",
    "dateLabel": "11/25(水) 授業",
    "details": [
      "三角定規を2枚持参する。できればハサミも持参する。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAwMzgyOTg5MDEy"
  },
  {
    "id": "music-festival-committee-nov17",
    "cat": "no",
    "subject": "音楽会",
    "thread": "82回生",
    "poster": "阿佐美優子",
    "posted": "11/17",
    "title": "音楽会行事委員：合唱整列図の確認・掲示",
    "dateLabel": "該当者",
    "details": [
      "合唱の整列図をクラスボックスに配置。各クラスで確認後、教室に掲示する。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk5OTQ2MjczNjg1"
  },
  {
    "id": "culture-festival-briefing-material-nov17",
    "cat": "no",
    "subject": "学校行事",
    "thread": "82回生",
    "poster": "石井靖子",
    "posted": "11/17",
    "title": "文化祭説明会資料",
    "dateLabel": "説明会配布資料",
    "details": [
      "文化祭説明会で使用したPDFを掲載。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/ODk5OTM4MzM0MTU3/details"
  },
  {
    "id": "library-committee-nov19",
    "cat": "no",
    "subject": "委員会",
    "thread": "82回生",
    "poster": "鈴木秀一",
    "posted": "11/17",
    "title": "図書委員会",
    "date": "2026-11-19",
    "dateLabel": "11/19(木) 12:30・該当者",
    "details": [
      "昼食持参で400教室に集合。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkxMTg1Mjg2MDM2"
  },
  {
    "id": "english-unit9-test-nov19",
    "cat": "hw",
    "subject": "英語",
    "thread": "82回生",
    "poster": "平岡裕子",
    "posted": "11/17",
    "title": "Unit 9 まとめテスト",
    "date": "2026-11-19",
    "dateLabel": "11/19(木)",
    "details": [
      "範囲：Keyワークpp.146〜157、文法プリント⑩〜⑬。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk5OTE4OTMzNTcx"
  },
  {
    "id": "math-proportion-print1-deadline-nov19",
    "cat": "hw",
    "subject": "数学",
    "thread": "数学",
    "poster": "森本奈央",
    "posted": "11/17",
    "title": "比例反比例（1）プリント：合格期限",
    "date": "2026-11-19",
    "dateLabel": "11/19(木) 合格期限",
    "details": [
      "11/19放課後は手渡しのみ受け付け。忘れずに提出する。"
    ],
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/p/ODkxMzE2OTU0ODgx"
  },
  {
    "id": "tech-home-class-nov17",
    "cat": "hw",
    "subject": "技術家庭",
    "thread": "82回生",
    "poster": "菊池菜々世",
    "posted": "11/17",
    "title": "技術家庭科：食分野の授業と実習記録プリント",
    "date": "2026-11-17",
    "dateLabel": "11/17(火) 提出",
    "details": [
      "教室で食分野の続きを実施。ファイル・iPad・定規を持参。",
      "実習の記録プリントの提出は本日まで。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkxMTM1ODM0NzIy"
  },
  {
    "id": "math-plane-figures-1-nov17",
    "cat": "hw",
    "subject": "数学",
    "thread": "数学",
    "poster": "森本奈央",
    "posted": "11/17",
    "title": "平面図形（1）：紙で提出するプリント",
    "dateLabel": "提出期限未記載",
    "details": [
      "学校で紙で提出する。欠席者も提出し、自宅でA4印刷したものでも可。",
      "問題PDFと解答PDFを掲載。"
    ],
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODk4ODc5Mjk5Njk1/details"
  },
  {
    "id": "english-merry-christmas-nov17",
    "cat": "no",
    "subject": "英語",
    "thread": "英語",
    "poster": "平岡裕子",
    "posted": "11/17",
    "title": "We Wish You a Merry Christmas",
    "dateLabel": "学習資料",
    "details": [
      "PDFを掲載。"
    ],
    "url": "https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/m/ODkxMDg0MTI3MDI2/details"
  },
  {
    "id": "english-first-time-forever-nov17",
    "cat": "no",
    "subject": "英語",
    "thread": "英語",
    "poster": "平岡裕子",
    "posted": "11/17",
    "title": "For the First Time in Forever",
    "dateLabel": "学習資料",
    "details": [
      "PDFを掲載。"
    ],
    "url": "https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/m/ODc0MTY3OTMyOTIx/details"
  },
  {
    "id": "gym-shoes-check-nov16",
    "cat": "no",
    "subject": "学校",
    "thread": "82回生",
    "poster": "松本珠希",
    "posted": "11/16",
    "title": "体育館シューズ：取り違え確認のお願い",
    "dateLabel": "該当者",
    "details": [
      "体育館シューズが自身のものか確認し、取り違えに気づいた場合は松本先生へ届ける。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODgzNDc5NDAzMDM1"
  },
  {
    "id": "admission-experience-volunteer-dec5",
    "cat": "no",
    "subject": "学校行事",
    "thread": "82回生",
    "poster": "馬場友紀",
    "posted": "11/16",
    "optional": true,
    "title": "入試体験会サポーターズ募集",
    "date": "2026-11-27",
    "dateLabel": "11/27(金) 締切・希望者",
    "details": [
      "12/5(土)の受付・教室／控室担当・相談コーナーの補助を募集。",
      "集合は早い係で12:00頃、解散は遅い係で16:30頃の予定。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk5NTQ0Mjk0NDQ5"
  },
  {
    "id": "reading-circle-prep-nov17",
    "cat": "hw",
    "subject": "学活",
    "thread": "82回生",
    "poster": "鈴木秀一",
    "posted": "11/16",
    "title": "読書会準備：課題図書を持参",
    "date": "2026-11-17",
    "dateLabel": "11/17(火) 学活",
    "details": [
      "読書会準備の会は読書中心のため、配布済みの課題図書を持参。",
      "図書委員は事前にワークシートを配布し、来週の読書会までに記入するよう案内。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk5NTU3MDQ3MTAx"
  },
  {
    "id": "representatives-committee-nov19",
    "cat": "no",
    "subject": "委員会",
    "thread": "82回生",
    "poster": "山本昂宏",
    "posted": "11/19",
    "title": "代表委員会",
    "date": "2026-11-19",
    "dateLabel": "11/19(木) 15:40・理科C・該当者",
    "details": [
      "15:40から理科Cで実施。",
      "先週配布した規約改正のプリントを持参。",
      "欠席する場合は必ず代理を立てる。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAwMzYyNzU3MDk3"
  },
  {
    "id": "eiken-grade3-text-correction-nov16",
    "cat": "no",
    "subject": "英検講座",
    "thread": "82回生",
    "poster": "中尾有子",
    "posted": "11/16",
    "title": "英検講座3級：テキスト名訂正",
    "dateLabel": "訂正",
    "details": [
      "「DAILY3週間」ではなく、市販の「DAILY15日間」が正しいテキスト名。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk5NDI2MDQ3MzE0"
  },
  {
    "id": "math-plane-figures-more4-nov16",
    "cat": "no",
    "subject": "数学",
    "thread": "数学",
    "poster": "森本奈央",
    "posted": "11/16",
    "title": "平面図形：もっと（4）",
    "dateLabel": "学習資料",
    "details": [
      "問題PDFと解答PDFを掲載。"
    ],
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODk3MjkzNTUxMTMz/details"
  },
  {
    "id": "eiken-application-nov19",
    "cat": "no",
    "subject": "英検",
    "thread": "82回生",
    "poster": "中尾有子",
    "posted": "11/19",
    "optional": true,
    "title": "英検申込み：11/20朝までに事務室納入口へ",
    "date": "2026-11-20",
    "dateLabel": "11/20(金) 朝まで・申込者",
    "details": [
      "申込みは11/19・20の2日間。",
      "申込書を持参したら、できるだけ朝のうちに事務室納入口へ入れる。納入口が開いていない場合があるため早めに対応する。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkxMzcyNTYwOTY1"
  },
  {
    "id": "home-textbook-nov19",
    "cat": "no",
    "subject": "家庭科",
    "thread": "82回生",
    "poster": "菊池菜々世",
    "posted": "11/19",
    "title": "家庭科：今週の授業に教科書も持参",
    "date": "2026-11-20",
    "dateLabel": "11/20(金) 3限・家庭科",
    "details": ["今週の家庭科の授業は、これまでの持ち物に加えて教科書も持参する。"],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAwMzU5MDQyOTg4"
  },
  {
    "id": "oc-absence-room-presentation-nov13",
    "cat": "hw",
    "subject": "英語",
    "thread": "82回生",
    "poster": "Matthew Collins",
    "posted": "11/13",
    "title": "OC Class欠席者：好きな部屋の発表課題",
    "dateLabel": "11/13(金) OC Class欠席者・期限はロイロで確認",
    "details": [
      "好きな部屋を絵・画像・写真で示し、4文を書いて発表する。",
      "ロイロのOC Class共有ノート／Unit 3 HWへ提出。"
    ]
  },
  {
    "id": "tech-home-test-scope-nov13",
    "cat": "no",
    "subject": "技術家庭",
    "thread": "82回生",
    "poster": "菊池菜々世",
    "posted": "11/13",
    "title": "技術・家庭科：試験範囲",
    "dateLabel": "試験日未記載",
    "details": [
      "情報×調理実験No.1・No.2、食物No.1〜No.6（No.6は次回配布）が範囲。",
      "情報のプリントは試験範囲に含まれない。"
    ]
  },
  {
    "id": "home-triangle-cloth-nov13",
    "cat": "no",
    "subject": "家庭科",
    "thread": "82回生",
    "poster": "菊池菜々世",
    "posted": "11/13",
    "title": "家庭科：展示した三角巾の持ち帰り・再提出",
    "dateLabel": "該当者",
    "details": [
      "展示された三角巾は一度持ち帰って洗濯し、再度提出する。展示はおよそ1年間の予定。"
    ]
  },
  {
    "id": "math-unsubmitted-nov19",
    "cat": "hw",
    "subject": "数学",
    "thread": "82回生",
    "poster": "森本奈央",
    "posted": "11/19",
    "title": "数学：未合格・未提出プリントの放課後対応",
    "date": "2026-11-19",
    "dateLabel": "11/19(木) 終礼清掃後・404教室",
    "details": [
      "比例反比例の利用（1）のプリントが未合格の人は、終礼清掃後に404教室へ。放課後は手渡しのみで、棚への提出はできない。",
      "平面図形No.4・5が未提出の人も404教室で取り組む。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAwMzkzMjUxNDY0"
  },
  {
    "id": "japanese-grammar-materials-nov20",
    "cat": "no",
    "subject": "国語",
    "thread": "82回生",
    "poster": "附属中学校伝達用",
    "posted": "11/19",
    "title": "国語（文法）：テキストと前回配布プリント2種を持参",
    "date": "2026-11-20",
    "dateLabel": "11/20(金) 国語（文法）・1〜3組",
    "details": ["テキスト、前回配布の「動詞の活用」と「活用表練習」のプリントを忘れずに持参する。"],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODk4MDA4ODQyMDQ0"
  },
  {
    "id": "winter-volunteer-nov20",
    "cat": "no",
    "subject": "学校",
    "thread": "総務",
    "poster": "菊池菜々世",
    "posted": "11/19",
    "optional": true,
    "title": "ウィンターボランティア企画・立ち番表作成",
    "date": "2026-11-20",
    "dateLabel": "11/20(金) 放課後15:30・自治会室・希望者",
    "details": [
      "ウィンターボランティアの企画を進める。前回参加できなかった人も参加可。",
      "立ち番表の作成を手伝える人も自治会室へ。"
    ],
    "url": "https://classroom.google.com/c/ODYxMzQ0NDY1OTgx/p/ODk5OTIxNjkyNjE4"
  },
  {
    "id": "japanese-grammar-final-scope-nov20",
    "cat": "no",
    "subject": "国語",
    "thread": "国語",
    "poster": "秦野桃子",
    "posted": "11/20",
    "title": "国語（文法）：2学期期末テスト範囲",
    "dateLabel": "期末テスト範囲・試験日未記載",
    "details": [
      "「つまずかない！文法の学習」pp.20〜33。",
      "プリント：二学期①品詞分類表、②動詞の活用、③動詞確認プリント、活用表練習プリント。",
      "豆プリント⑧〜⑬（⑫・⑬は最後の授業で配布）。活用表を何も見ずに書けるよう練習する。"
    ],
    "url": "https://classroom.google.com/c/ODY0MDgzNTIwNTQ5/p/ODkxMzg2Mjk3OTY4",
    "hasLink": true
  },
  {
    "id": "menu-development-project-nov20",
    "cat": "no",
    "subject": "学校",
    "thread": "82回生",
    "poster": "遠山弥生",
    "posted": "11/20",
    "optional": true,
    "title": "食堂メニュー開発プロジェクト：追加メンバー募集",
    "date": "2026-11-27",
    "dateLabel": "11/27(金)まで・希望者",
    "details": [
      "食堂とコラボしたメニュー開発と、生成AIを活用したPRに取り組むプロジェクト。",
      "希望者は11/27までに申込用紙を提出。提出・質問は押切先生または遠山先生へ。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAxMTU5NjQ2NTIw"
  },
  {
    "id": "timetable-nov23",
    "cat": "no",
    "subject": "時間割",
    "thread": "82回生",
    "poster": "松本珠希",
    "posted": "11/20",
    "title": "11/23〜11/27の時間割【3組】",
    "date": "2026-11-27",
    "dateLabel": "11/23(月)〜11/27(金)",
    "details": [
      "11/23(月)は勤労感謝の日で休み。",
      "11/24(火)の1・2限は読書会。持ち物は班で決めた本とプリント。",
      "3組の時間割はページ上部の週間時間割に反映。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/OTAwNjAzMzg4MDk5/details"
  },
  {
    "id": "final-exams-dec2026",
    "cat": "no",
    "subject": "試験",
    "thread": "82回生",
    "poster": "松本珠希",
    "posted": "11/20",
    "title": "2学期期末テスト時間割（1年）",
    "date": "2026-12-04",
    "dateLabel": "12/1(火)〜12/4(金)",
    "details": [
      "12/1(火)：英語 8:50〜9:40、社会 9:55〜10:35、国語 10:50〜11:40。",
      "12/2(水)：数学（平面図形）8:50〜9:45、理科2 10:00〜10:40、英単語・OCは10:55開始予定・35分に変更。終了時刻は要確認。",
      "12/3(木)：理科1 8:50〜9:25、国語 9:40〜10:30、数学（比例反比例の利用）10:45〜11:25。",
      "12/4(金)：社会 8:50〜9:20、技家 9:35〜10:05。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/m/OTAwNjAxMDc5Mzg4/details"
  },
  {
    "id": "broadcast-assembly-nov24",
    "cat": "no",
    "subject": "学校",
    "thread": "82回生",
    "poster": "松本珠希",
    "posted": "11/20",
    "title": "放送朝礼：8:35までに着席",
    "date": "2026-11-24",
    "dateLabel": "11/24(火) 8:35まで",
    "details": ["放送朝礼のため、8:35までに教室で着席する。"],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkxNDM5NDYzMzI2"
  },
  {
    "id": "lost-property-office-nov30",
    "cat": "no",
    "subject": "学校",
    "thread": "82回生",
    "poster": "松本珠希",
    "posted": "11/25",
    "title": "落とし物：来週月曜までに引き取り",
    "date": "2026-11-30",
    "dateLabel": "11/30(月)まで",
    "details": [
      "落とし物に心当たりがある人は、来週月曜までに引き取る。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAxMTM1OTQ3MDM2"
  },
  {
    "id": "reading-circle-nov24",
    "cat": "no",
    "subject": "学活",
    "thread": "82回生",
    "poster": "松本珠希",
    "posted": "11/20",
    "title": "1年生：読書会（1・2限）",
    "date": "2026-11-24",
    "dateLabel": "11/24(火) 1・2限",
    "details": [
      "班で決めた本とプリントを持参する。",
      "図書委員は班分けを発表し、班の一覧を掲示する。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAwNTk3MTYyNDg5"
  },
  {
    "id": "regulation-amendment-vote-dec4",
    "cat": "no",
    "subject": "学校",
    "thread": "82回生",
    "poster": "生徒会総務",
    "posted": "11/20",
    "title": "生徒会規約改正：12/4に全校学級投票",
    "date": "2026-12-04",
    "dateLabel": "12/4(金) 全校学級投票",
    "details": [
      "2学期制への移行に伴う生徒会規約改正案が代表委員会で可決。",
      "12/4の投票前に改正案を確認。12/4追記で質疑応答記録を追加。",
      "十月祭の委員会準備は係ごとに対応。自治活動の役職人数は来年度の実施後に検討する。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkxNDc1Mjc5MDgy",
    "hasLink": true
  },
  {
    "id": "dream-notebook-dec9",
    "cat": "hw",
    "subject": "学校",
    "thread": "生徒会総務",
    "poster": "生徒会総務",
    "posted": "11/20",
    "title": "Dream Notebook：学級名も記入して提出",
    "date": "2026-12-09",
    "dateLabel": "12/9(水) 提出",
    "details": ["Dream Notebookに学級名も記入し、終礼時の箱へ提出する。"],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODgzNTk0MDUyMzE5"
  },
  {
    "id": "minori-house-volunteer-nov27",
    "cat": "no",
    "subject": "学校",
    "thread": "生徒会総務",
    "poster": "生徒会総務",
    "posted": "11/20",
    "optional": true,
    "title": "みのりの家ボランティア：希望者募集",
    "date": "2026-11-27",
    "dateLabel": "11/27(金) 締切・希望者",
    "details": ["配布したチラシまたは学校掲示の案内を確認し、希望者は締切までに申し込む。"],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODgzNTk0MDUyMzE5"
  },
  {
    "id": "science1-final-scope-nov20",
    "cat": "no",
    "subject": "理科",
    "thread": "82回生",
    "poster": "松本俊彦",
    "posted": "11/20",
    "title": "理科1分野：2学期期末テスト範囲・持ち物",
    "date": "2026-12-03",
    "dateLabel": "12/3(木) 期末テスト",
    "details": [
      "範囲：プリントNo.11・No.11-2（酸素・窒素・二酸化炭素・水素のみ）、No.17（アンモニアの発生）、No.18「ものが見える」〜No.22（凸レンズ1）。",
      "テストには分度器と普通の定規を1本持参する。貸し借りはしない。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkxNDc1NTIyOTE2"
  },
  {
    "id": "sports-key-final-tally-nov20",
    "cat": "hw",
    "subject": "体育部",
    "thread": "82回生",
    "poster": "押切衣舞",
    "posted": "11/20",
    "title": "体育部：空カギ最終集計をロイロで送信",
    "date": "2026-11-20",
    "dateLabel": "11/20(金) 終礼後すぐ",
    "details": ["体育部部長は、終礼後すぐに空カギの最終集計結果をロイロで押切先生へ送信する。"],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkxNDM5MjgyNjEw"
  },
  {
    "id": "english-oc-final-study-guide-nov20",
    "cat": "no",
    "subject": "英語",
    "thread": "英語",
    "poster": "Matthew Collins",
    "posted": "11/20",
    "title": "英語OC：期末テスト学習ガイド・配布物",
    "date": "2026-12-02",
    "dateLabel": "12/2(水) 英単語・OCテスト",
    "details": [
      "学習ガイドを確認して、記載の範囲を学習する。",
      "配布物が手元にない場合は、添付資料を確認する。"
    ],
    "url": "https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/p/ODkxNDc3NTUyMjY5"
  },
  {
    "id": "mail-QBJJS1uFla",
    "cat": "no",
    "date": "2026-11-20",
    "dateLabel": "11/20(金) 配信",
    "subject": "学校",
    "title": "中高一体化・一貫化の新たな体制づくり：経過報告",
    "details": [
      "10/19公開の動画と、その後のアンケートへの協力に対する経過報告。",
      "土曜日の登校は、生徒・保護者の負担軽減と教育目標の両立を目指して検討中。11月末までに報告予定。",
      "十月祭・もみじ祭については、中高とも生徒との対話の機会を設け、検討を進めている。"
    ],
    "thread": "",
    "poster": "保護者向けメール",
    "posted": "11/20",
    "mail": true,
    "mailPageUrl": "https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/QBJJS1uFla"
  },
  {
    "id": "science2-final-scope-nov21",
    "cat": "hw",
    "subject": "理科2分野",
    "thread": "82回生",
    "poster": "大越佳子",
    "posted": "11/21",
    "title": "理科2分野：2学期期末テスト範囲",
    "date": "2026-12-02",
    "dateLabel": "12/2(水) 理科2分野テスト",
    "details": [
      "範囲：プリントNo.15〜19。",
      "11月の星空、関連する理科便覧とマイクリアも確認する。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkxNTIyMDU3NzYy"
  },
  {
    "id": "math-plane-figure1-deadline-nov27",
    "cat": "hw",
    "subject": "数学",
    "thread": "数学",
    "poster": "森本奈央",
    "posted": "11/24",
    "title": "平面図形(1)プリント：合格締切",
    "date": "2026-11-27",
    "dateLabel": "11/27(金) 放課後まで",
    "details": [
      "平面図形(1)のプリントは11/27(金)までに合格する。",
      "当日放課後は手渡しのみ受け付ける。今日持っている人は提出してから帰る。"
    ],
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/p/OTAwOTkwMDExMjU5"
  },
  {
    "id": "mail-QBOCfCdRaz",
    "cat": "no",
    "date": "2027-01-01",
    "dateLabel": "2027年1月から",
    "subject": "学校",
    "title": "災害給付金制度：申請システムをリニューアル",
    "details": [
      "学校管理下の災害給付金制度（日本スポーツ振興センター・JSC）の申請システムが2027年1月から新しくなる。",
      "保護者向け案内の配布資料を確認する。"
    ],
    "thread": "",
    "poster": "保護者向けメール",
    "posted": "11/24",
    "mail": true,
    "mailUrl": "https://object-storage.c3j1.conoha.io/v1/AUTH_adf35b4d7a594dd89ae73ed67cfc1169/jwu-j-net/QBOCfC7Hjd",
    "mailPageUrl": "https://www.y.line-nt.com/linenet/member/jwu-j-net/Q2INSF1UQi/mail/QBOCfCdRaz"
  },
  {
    "id": "eiken-online-conversation-nov24",
    "cat": "no",
    "optional": true,
    "subject": "英検",
    "thread": "82回生",
    "poster": "斉当かおり",
    "posted": "11/24",
    "title": "英検2次対策：希望者向けオンライン英会話",
    "date": "2026-12-03",
    "dateLabel": "12/3(木) 申込締切・希望者",
    "details": [
      "3月末の英検2次試験に向けた希望者対象のオンライン英会話。",
      "申込みは12/3(木)まで、入金は12/4(金)まで。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkxNTg5NDM5NTcy",
    "hasLink": true
  },
  {
    "id": "kanji-kentei-feb2027-nov24",
    "cat": "no",
    "optional": true,
    "subject": "国語",
    "thread": "82回生",
    "poster": "鈴木秀一",
    "posted": "11/24",
    "title": "漢字検定：インターネット申込み締切",
    "date": "2026-11-27",
    "dateLabel": "11/27(金) 申込締切・希望者",
    "details": [
      "2027/2/5(金)実施の漢字検定。昨年と異なりインターネットで申し込む。",
      "旧締切は11/27。11/30の続報ではサイト障害のため復旧後の申込が可能。団体申込は1000円割引。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkxNDc0MjU3MDMx"
  },
  {
    "id": "history-final-scope-nov24",
    "cat": "hw",
    "subject": "社会",
    "thread": "82回生",
    "poster": "馬場友紀",
    "posted": "11/24",
    "title": "歴史：期末テスト範囲・試験時間変更",
    "date": "2026-12-01",
    "dateLabel": "12/1(火) 社会テスト",
    "details": [
      "範囲：プリントNo.11〜13。内容がまたがるためNo.11も含む。",
      "授業スライドとおさらいプリントも確認する。テスト時間は30分から25分へ変更。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/ODkxNTg1NjQxMjE3"
  },
  {
    "id": "home-lesson-supplies-nov24",
    "cat": "no",
    "subject": "家庭科",
    "thread": "82回生",
    "poster": "菊池菜々世",
    "posted": "11/24",
    "title": "家庭科：今週の授業の持ち物・場所",
    "dateLabel": "今週の授業・1・2・3・5・6組",
    "details": [
      "ファイル、オレンジの教科書、裁縫箱、刺繍枠・針糸などのキット、iPadを持参する。",
      "場所は被服室B。プリントを整理し、忘れ物がないよう確認する。"
    ],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAwNzQyOTU3NDk2"
  },
  {
    "id": "japanese-textbook-nov24",
    "cat": "no",
    "subject": "国語",
    "thread": "82回生",
    "poster": "鈴木秀一",
    "posted": "11/24",
    "title": "国語（鈴木）：次回から教科書を持参",
    "dateLabel": "次回の授業から",
    "details": ["国語（鈴木）の授業には、次の時間から教科書を持参する。"],
    "url": "https://classroom.google.com/c/ODU4NTUxNTUzOTEy/p/OTAxMDIxMjk3NTA1"
  },
  {
    "id": "math-plane-more5-nov24",
    "cat": "no",
    "subject": "数学",
    "thread": "数学",
    "poster": "森本奈央",
    "posted": "11/24",
    "title": "平面図形 もっと（5）：問題・解答PDF",
    "dateLabel": "11/24(火) 配布",
    "details": ["平面図形「もっと（5）」の問題PDFと解答PDFを配布。"],
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/ODk3MjkzODE4MDQ5/details"
  },
  {
    "id": "math-plane-quiz-retest-nov24",
    "cat": "no",
    "subject": "数学",
    "thread": "数学",
    "poster": "森本奈央",
    "posted": "11/24",
    "title": "平面図形小テスト：再試・解き直し案内",
    "date": "2026-11-25",
    "dateLabel": "11/25(水) 20:00まで・該当者",
    "details": [
      "9点以下の人は、やり直しプリントを丸付け・直しまで行い、11/25(水)20:00までにロイロへ提出する。",
      "再試は11/26(木)・11/27(金)朝8:10から400教室、または11/27(金)終礼後に402教室。"
    ],
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/m/OTAwMTc4NTIxMzYz/details"
  },
  {
    "id": "english-unit9-model-answer-nov24",
    "cat": "no",
    "subject": "英語",
    "thread": "英語",
    "poster": "平岡裕子",
    "posted": "11/24",
    "title": "Unit 9：テスト模範解答PDF",
    "dateLabel": "11/24(火) 配布",
    "details": ["Unit 9テストの模範解答PDFを配布。"],
    "url": "https://classroom.google.com/c/ODU5Mzk5NTI1NzA5/m/OTAxMDAwMTA0Mzcx/details"
  },
  {
    "id": "math-final-scope-nov25",
    "cat": "hw",
    "subject": "数学",
    "thread": "数学",
    "poster": "森本奈央",
    "posted": "11/25",
    "title": "数学：2学期期末テスト範囲（平面図形・比例反比例）",
    "date": "2026-12-03",
    "dateLabel": "12/2(水)・12/3(木) 数学テスト",
    "details": [
      "平面図形：教科書p.158〜187・p.284〜286、完成ノートp.89〜120、プリント(1)(2)・もっと(1)〜(7)・抜粋No.1〜7。分度器機能のない定規とコンパスを持参。忘れても貸出なし。",
      "比例反比例の利用：教科書p.148〜152・p.282〜283、完成ノートp.73〜82、授業プリント(1)・もっと(1)〜(3)・抜粋No.1〜2。"
    ],
    "url": "https://classroom.google.com/c/ODQ5MzY4MjU2Mzg0/p/ODk3MzAxNjMzNDY5"
  },
]
};
