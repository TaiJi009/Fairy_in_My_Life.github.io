export type Locale = 'en' | 'zh'

export interface MessageTree {
  [key: string]: string | MessageTree
}

function isTree(v: string | MessageTree): v is MessageTree {
  return typeof v === 'object' && v !== null && !Array.isArray(v)
}

export function lookup(tree: MessageTree, path: string): string | undefined {
  const parts = path.split('.')
  let cur: string | MessageTree | undefined = tree
  for (const p of parts) {
    if (!cur || !isTree(cur)) return undefined
    cur = cur[p]
  }
  return typeof cur === 'string' ? cur : undefined
}

export const catalog: Record<Locale, MessageTree> = {
  en: {
    meta: {
      title: 'Ragdoll Guide | Fairy In My Life',
    },
    a11y: {
      toggleDark: 'Switch to dark mode',
      toggleLight: 'Switch to light mode',
      switchToZh: 'Switch to Chinese',
      switchToEn: 'Switch to English',
    },
    nav: {
      brand: 'Ragdoll Guide',
      about: 'About',
      looks: 'Looks',
      care: 'Care',
      health: 'Health',
      adopt: 'Adopt',
    },
    hero: {
      badge: 'The Puppy Cat',
      title: 'Fairy In My Life',
      body: 'A feline of ethereal beauty and profound gentleness. Known for their propensity to go limp like a ragdoll when held, these companions bridge the gap between pet and pure affection.',
      ctaPrimary: 'Explore the Breed',
      ctaSecondary: 'Care Checklist',
      pure: 'PURE',
      cardTitle: 'Docile Nature',
      cardSubtitle: 'Signature relaxation response',
    },
    nicknames: {
      title: 'Names that Define Them',
      fairyTitle: 'Fairy Cat',
      fairyBody:
        'Attributed to their whimsical appearance and the soft, dream-like quality of their long silken fur.',
      puppyTitle: 'Puppy Cat',
      puppyBody:
        'Highly social and loyal, they often follow their owners from room to room just like a faithful canine friend.',
      tagGentle: 'Gentle',
      tagQuiet: 'Quiet',
      tagAffectionate: 'Affectionate',
      ragdollTitle: 'Ragdoll',
      ragdollBody:
        'The literal namesake derived from their unique biological response of complete muscular relaxation when picked up.',
    },
    timeline: {
      title: 'Tracing the Origins',
      t1Title: 'Early 1960s, Riverside, CA',
      t1Body:
        "Ann Baker discovers a feral white long-haired cat named Josephine. After an accident, Josephine's subsequent litters exhibited an unusually docile temperament.",
      t2Title: 'Breed Development',
      t2Body:
        'Baker carefully selected kittens with the desired "limp" trait and non-matting fur, creating the foundation for the breed we love today.',
      t3Title: 'Global Recognition',
      t3Body:
        'The International Cat Association (TICA) and others recognize the Ragdoll as a distinct, regal breed known for its "gentle giant" status.',
    },
    looks: {
      eyesTitle: 'Ethereal Blue Eyes',
      eyesBody:
        'The hallmark of every purebred Ragdoll is their large, oval, vivid blue eyes. The intensity of blue can vary but is always striking.',
      sigLabel: 'Signature Color',
      sigName: 'Deep Azure Sky',
      femaleRange: '3.6 - 6.8kg',
      femaleLabel: 'Females',
      maleRange: '5.4 - 9.1kg',
      maleLabel: 'Males',
      paletteTitle: 'The Palette of the Breed',
      seal: 'Seal',
      blue: 'Blue',
      chocolate: 'Chocolate',
      lilac: 'Lilac',
      red: 'Red',
      cream: 'Cream',
      colorpointTitle: 'Colorpoint',
      colorpointBody:
        'Classic points (ears, face, feet, tail) in a darker shade with no white markings allowed.',
      mittedTitle: 'Mitted',
      mittedBody:
        'Dark points but with "white mittens" on the front paws and "white boots" on the back legs.',
      bicolorTitle: 'Bicolor',
      bicolorBody:
        "Features an inverted 'V' white marking on the face, white legs, and a white chest/underbelly.",
    },
    temperament: {
      title: 'The Gentle Spirit',
      body: 'Ragdolls are not "high-intensity" cats. They prefer staying low to the ground and are often found relaxing on the sofa rather than the top of a bookshelf.',
      indoorTitle: 'Indoor Priority',
      indoorBody:
        'Due to their lack of aggression and trusting nature, Ragdolls should remain strictly indoor cats for their own safety.',
      laidBack: 'Laid-Back',
    },
    care: {
      title: 'Living with Royalty',
      subtitle:
        'Daily care for a Ragdoll is about maintaining that silk-like coat and ensuring their social needs are met.',
      groomingTitle: 'Grooming',
      groomingBody:
        'Brush twice weekly with a steel comb to prevent tangles. Their fur rarely mats, making maintenance easy.',
      nutritionTitle: 'Nutrition',
      nutritionBody:
        'Require high-protein diets. Use a 7-day transition rule when switching food brands to avoid upset.',
      hygieneTitle: 'Hygiene',
      hygieneBody:
        'Keep the litter box pristine; Ragdolls can be fastidious about cleanliness. Trim nails every 2-3 weeks.',
      enrichmentTitle: 'Enrichment',
      enrichmentBody:
        'Gentle play sessions and interactive toys. They love fetching soft balls and puzzle feeders.',
    },
    health: {
      title: 'Longevity & Wellness',
      subtitle:
        'With proper care and indoor living, a Ragdoll can be your companion for nearly two decades.',
      hcmTitle: 'HCM Screening',
      hcmBody:
        'Hypertrophic Cardiomyopathy is a genetic risk. Ensure your breeder provides DNA clearances for both parents.',
      statYears: '12-17',
      statYearsLabel: 'Years Average Lifespan',
      statAnnual: 'Annual',
      statAnnualLabel: 'Veterinary Wellness Exam',
      statTwice: 'Twice',
      statTwiceLabel: 'Daily Dental Care Routine',
    },
    selfCheck: {
      title: 'Is a Ragdoll right for you?',
      subtitle: 'Evaluate your lifestyle against these breed traits',
      prosTitle: 'Pros (The Matches)',
      pro1: 'You want a "lap cat" personality',
      pro2: 'You have kids or other pets',
      pro3: 'You prefer a quiet household',
      consTitle: 'Cons (The Considerations)',
      con1: 'You are away from home 10+ hours',
      con2: 'You suffer from cat allergies',
      con3: 'You want an active, leaping cat',
    },
    adoption: {
      title: 'Bringing Home Royalty',
      subtitle:
        'The first few days are critical for a Ragdoll to feel secure. Start small and expand their world slowly.',
      step1Bold: 'Safe Room First:',
      step1:
        'Start them in a small room with their food, bed, and litter to prevent being overwhelmed.',
      step2Bold: 'Scent Exchange:',
      step2: 'Swap blankets between new and resident pets before direct face-to-face contact.',
      step3Bold: 'Gradual Intro:',
      step3: 'Open the door slightly to allow them to explore the rest of the home at their own pace.',
      checklistTitle: 'Reputable Breeder Checklist',
      check1: 'Registered with TICA or CFA',
      check2: 'Written health guarantees',
      check3: 'Kittens kept until 12-14 weeks',
      check4: 'Parents have clear genetic testing',
    },
    fun: {
      title: 'Did You Know?',
      fact1: 'Ragdolls are born completely white and develop their color patterns as they grow older.',
      fact2:
        'They take much longer to mature than other breeds, not reaching full size and coat until 4 years old.',
      fact3: 'Many Ragdolls are fascinated by water and may even try to join you in the shower!',
      tipLabel: 'Tip of the Day',
      tipBody:
        '"Always pick up a Ragdoll using both hands—one under the front legs and one supporting their hindquarters to help them feel safe when they go limp."',
    },
    footer: {
      disclaimer: 'Educational content compiled from public sources; not veterinary advice',
      terms: 'Terms',
      privacy: 'Privacy',
      resources: 'Resources',
      copyright: '© 2026 Ethereal Felines',
    },
  },
  zh: {
    meta: {
      title: '布偶猫指南 | 我生命中的仙女',
    },
    a11y: {
      toggleDark: '切换到深色模式',
      toggleLight: '切换到浅色模式',
      switchToZh: '切换到中文',
      switchToEn: '切换到英文',
    },
    nav: {
      brand: '布偶猫指南',
      about: '概览',
      looks: '外貌',
      care: '护理',
      health: '健康',
      adopt: '领养',
    },
    hero: {
      badge: '小狗猫',
      title: '我生命中的仙女',
      body: '它们空灵美丽、性情温和。被抱起时常像布偶一样全身放松，是介于宠物与温柔陪伴之间的存在。',
      ctaPrimary: '了解品种',
      ctaSecondary: '护理清单',
      pure: '纯粹',
      cardTitle: '温顺天性',
      cardSubtitle: '标志性的放松反应',
    },
    nicknames: {
      title: '那些定义它们的名字',
      fairyTitle: '仙女猫',
      fairyBody: '因其梦幻般的外表与丝绸般的长毛质感，仿佛来自童话。',
      puppyTitle: '小狗猫',
      puppyBody: '极度黏人且忠诚，会像小狗一样跟着主人在房间之间穿梭。',
      tagGentle: '温和',
      tagQuiet: '安静',
      tagAffectionate: '亲人',
      ragdollTitle: '布偶猫',
      ragdollBody: '名字直译自被抱起时肌肉完全放松、宛如布偶的独特反应。',
    },
    timeline: {
      title: '溯源时间线',
      t1Title: '1960 年代初，加州河滨市',
      t1Body:
        '安·贝克（Ann Baker）发现一只名叫约瑟芬（Josephine）的白色野生长毛猫。经历事故后，约瑟芬后续几窝幼猫性情异常温顺。',
      t2Title: '品种培育',
      t2Body:
        '贝克刻意选育具有“松软”特质且不易打结的幼猫，奠定了今日布偶猫的基础。',
      t3Title: '全球认可',
      t3Body:
        '国际猫协会（TICA）等机构将布偶猫认定为独立品种，以“温柔巨人”著称。',
    },
    looks: {
      eyesTitle: '梦幻蓝眼',
      eyesBody: '纯种布偶的标志性特征是大而椭圆、色泽鲜明的蓝眼，深浅可有变化，但总是令人印象深刻。',
      sigLabel: '代表色',
      sigName: '深邃天蓝',
      femaleRange: '3.6 - 6.8 公斤',
      femaleLabel: '雌性',
      maleRange: '5.4 - 9.1 公斤',
      maleLabel: '雄性',
      paletteTitle: '被毛色系',
      seal: '海豹色',
      blue: '蓝色',
      chocolate: '巧克力色',
      lilac: '淡紫色',
      red: '红色',
      cream: '奶油色',
      colorpointTitle: '重点色',
      colorpointBody: '经典重点（耳、面、四肢、尾）颜色更深，不允许白斑。',
      mittedTitle: '手套色',
      mittedBody: '深色重点，但前爪有“白手套”、后肢有“白靴”。',
      bicolorTitle: '双色',
      bicolorBody: '面部有倒 V 形白斑，四肢与胸腹为白色。',
    },
    temperament: {
      title: '温柔的灵魂',
      body: '布偶猫并非“高能量”型猫咪，更喜欢待在低处，常在沙发休憩而非书架顶端。',
      indoorTitle: '优先室内饲养',
      indoorBody: '由于攻击性低且信任人类，为安全起见，建议严格室内饲养。',
      laidBack: '慵懒松弛',
    },
    care: {
      title: '与“皇室”同住',
      subtitle: '日常护理重在维持丝绸般的被毛，并满足它们的社交需求。',
      groomingTitle: '被毛梳理',
      groomingBody: '每周用钢梳梳理两次以防打结；被毛不易毡化，护理相对轻松。',
      nutritionTitle: '营养饮食',
      nutritionBody: '需要高蛋白饮食；更换品牌时请用 7 天渐进过渡，避免肠胃不适。',
      hygieneTitle: '卫生护理',
      hygieneBody: '保持猫砂盆清洁；布偶猫往往很爱干净。每 2–3 周修剪指甲。',
      enrichmentTitle: '丰容互动',
      enrichmentBody: '温和的游戏与互动玩具；它们喜欢轻量巡回游戏与益智喂食器。',
    },
    health: {
      title: '寿命与健康',
      subtitle: '在良好护理与室内生活下，布偶猫可陪伴你近二十年。',
      hcmTitle: 'HCM 筛查',
      hcmBody: '肥厚型心肌病（HCM）存在遗传风险，请确认繁育者提供父母双方的基因检测证明。',
      statYears: '12–17',
      statYearsLabel: '年平均寿命（岁）',
      statAnnual: '每年',
      statAnnualLabel: '兽医健康体检',
      statTwice: '每日两次',
      statTwiceLabel: '口腔护理习惯',
    },
    selfCheck: {
      title: '布偶猫适合你吗？',
      subtitle: '对照以下特质评估你的生活方式',
      prosTitle: '加分项（更匹配）',
      pro1: '你想要一只“膝上猫”性格',
      pro2: '你家里有孩子或其他宠物',
      pro3: '你偏好安静的家庭环境',
      consTitle: '需考量（可能不适合）',
      con1: '你每天离家超过 10 小时',
      con2: '你对猫过敏',
      con3: '你想要活泼好跳、上蹿下跳的猫',
    },
    adoption: {
      title: '迎它回家',
      subtitle: '最初几天对布偶建立安全感至关重要：从小空间开始，再慢慢扩大活动范围。',
      step1Bold: '先设安全房：',
      step1: '先让它待在小房间，备好食物、床铺与猫砂盆，避免一下子压力过大。',
      step2Bold: '气味交换：',
      step2: '在正式见面前，先交换新旧宠物的毯子熟悉气味。',
      step3Bold: '循序渐进：',
      step3: '稍微开门，让它按自己的节奏探索家中其他区域。',
      checklistTitle: '正规繁育者检查清单',
      check1: '在 TICA 或 CFA 注册',
      check2: '提供书面健康保障',
      check3: '幼猫至少养到 12–14 周才离巢',
      check4: '父母双方有清晰的基因检测记录',
    },
    fun: {
      title: '你知道吗？',
      fact1: '布偶猫出生时全身雪白，随着年龄增长才逐渐显现花纹与颜色。',
      fact2: '它们成熟缓慢，通常要到 4 岁才达到体型与被毛的完全状态。',
      fact3: '许多布偶猫对水很好奇，甚至会想陪你一起淋浴！',
      tipLabel: '今日小贴士',
      tipBody:
        '“抱起布偶时请用双手：一手托住前肢下方，一手托住后躯，让它在‘变软’时也能感到安稳。”',
    },
    footer: {
      disclaimer: '内容为公开资料整理，仅供科普，不构成兽医建议',
      terms: '条款',
      privacy: '隐私',
      resources: '资源',
      copyright: '© 2026 Ethereal Felines',
    },
  },
}
