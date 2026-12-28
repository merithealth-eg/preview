const n=JSON.parse(`{
  "guideSections": [
    {
      "id": "intro",
      "slug": "intro",
      "category": "basics",
      "kicker": "关于本指南",
      "title": "简介",
      "shortLabel": "简介",
      "icon": "file-text",
      "summary": "在反复收到有关性传播感染是什么、如何传播以及感染与疾病之间的区别的问题后，Merit Initiative 以通俗易懂的语言编写了本指南，以便更容易获取和理解健康信息。",
      "paragraphs": [
        "本指南旨在提供可靠的初步知识，帮助读者了解感染，识别可能的症状，并知道何时需要测试或医疗建议，而不是恐吓策略或耻辱。"
      ],
      "callout": {
        "tone": "note",
        "title": "注意",
        "text": "本指南用于健康教育，不能代替医生或检查。仅根据症状无法诊断感染，请勿自行开始治疗或使用抗生素。"
      },
      "readingMinutes": 1,
      "searchKeywords": "介绍优点倡议指南最后更新的医疗审查 introduction merit initiative guide last updated medical review"
    },
    {
      "id": "sexual-health",
      "slug": "sexual-health",
      "category": "basics",
      "kicker": "世界卫生组织定义",
      "title": "什么是性健康？",
      "shortLabel": "性健康",
      "icon": "heart-pulse",
      "summary": "世界卫生组织将性健康定义为与性有关的身体、情感、心理和社会健康状态，而不仅仅是没有疾病或功能障碍。",
      "subsections": [
        {
          "title": "在实践中意味着什么",
          "bullets": [
            "准确的信息：它可以帮助您做出明智的决定。",
            "尊重和安全：没有胁迫、暴力或歧视。",
            "医疗保健：您可以获得尊重隐私的服务。",
            "预防：感染和意外怀孕。"
          ]
        }
      ],
      "sourceIds": [
        "who-sti"
      ],
      "readingMinutes": 1,
      "searchKeywords": "性健康定义世界卫生组织身体情感心理社会福祉 sexual health definition WHO physical emotional mental social well-being"
    },
    {
      "id": "sti-std",
      "slug": "sti-std",
      "category": "basics",
      "kicker": "医学术语",
      "title": "感染还是疾病？",
      "englishTag": "STI / STD",
      "shortLabel": "感染还是疾病？",
      "icon": "scale",
      "summary": "性传播感染（STI）：体内存在传染源，并且可能根本没有任何症状。",
      "paragraphs": [
        "性传播疾病 (STD)：通常在感染引起症状或医疗并发症时使用。现代医学更喜欢使用“性传播感染”一词，因为它包括没有症状的病例。"
      ],
      "callout": {
        "tone": "info",
        "text": "在本指南中，我们使用“性传播感染”一词以避免耻辱，因为它更准确地描述没有症状的病例。"
      },
      "sourceIds": [
        "who-sti"
      ],
      "readingMinutes": 1,
      "searchKeywords": "感染性疾病 STI STD 区别术语 柱头 infection disease STI STD difference terminology stigma"
    },
    {
      "id": "hiv",
      "slug": "hiv",
      "category": "viral",
      "kicker": "病毒感染",
      "title": "人类免疫缺陷病毒 (HIV)",
      "englishTag": "HIV",
      "shortLabel": "HIV",
      "icon": "ribbon",
      "isInfection": true,
      "summary": "HIV 以免疫细胞为目标，最重要的是 CD4 细胞，如果不进行治疗，它会削弱免疫系统抵抗某些感染和疾病的能力。艾滋病是感染的晚期阶段，而不是该病毒的别称。",
      "transmitYes": [
        "当病毒处于可传播水平时，在没有适当屏障方法的情况下进行阴道或肛交。",
        "共用被血液污染的针头、注射器或注射设备。",
        "在怀孕、分娩或哺乳期间从母亲传给孩子；通过护理和治疗可以大大降低风险。",
        "输入受污染的血液，这在血液筛查系统中非常罕见。"
      ],
      "transmitNo": [
        "握手或拥抱。",
        "共享食物、饮料或厕所。",
        "昆虫叮咬。",
        "普通口水。"
      ],
      "subsections": [
        {
          "title": "简短的历史",
          "paragraphs": [
            "保存的样本显示，至少自 20 世纪 50 年代末以来，人类就感染了 HIV。艾滋病于 1981 年在医学上得到承认，该病毒在 20 世纪 80 年代初被分离和描述。"
          ]
        },
        {
          "title": "可能的症状",
          "paragraphs": [
            "可能多年没有任何症状。有些人在感染几周后出现流感样症状，例如："
          ],
          "bullets": [
            "发烧或发冷。",
            "喉咙痛。",
            "皮疹。",
            "淋巴结肿大。",
            "头痛和肌肉或关节疼痛。",
            "盗汗或疲劳。",
            "有时口腔或生殖器溃疡。"
          ],
          "note": {
            "tone": "info",
            "text": "这些症状不是 HIV 特有的，也不能证明感染。测试是了解情况的唯一方法。"
          }
        },
        {
          "title": "测试和窗口期",
          "paragraphs": [
            "窗口期是指从暴露到特定测试可以检测到感染的时间点之间的时间。它不是固定的 72 小时休眠，并且根据测试类型而有所不同："
          ],
          "bullets": [
            "PCR检测（NAT）：通常10至33天。",
            "第四代快速测试：14天。",
            "第三代测试：28天。",
            "二代测试：56天。"
          ],
          "note": {
            "tone": "note",
            "text": "根据暴露日期和测试类型，遵循服务提供商设置的重新测试时间。"
          }
        },
        {
          "title": "治疗",
          "paragraphs": [
            "本指南未列出 HIV 药物治疗细节；它指出，持续治疗可以将病毒载量降低到不可检测的水平（U=U）。"
          ],
          "note": {
            "tone": "note",
            "text": "治疗决定和后续治疗由医疗保健提供者完成。"
          }
        },
        {
          "title": "预防：PrEP、PEP 和 U=U",
          "bullets": [
            "PrEP：可能从中受益的人在可能接触艾滋病毒之前服用的预防药物。每日治疗方案是存在的，并且有些治疗方案取决于药物、暴露类型和指南。 2-1-1 方案并不适合所有人或每种类型的暴露，未经专家建议不应使用。",
            "PEP：可能接触后的紧急预防性治疗。立即就医并尽快开始治疗；根据指南，开始不得晚于暴露后 72 小时，疗程通常持续 28 天。",
            "长效注射剂 PrEP：有一种形式每两个月注射一次（卡博替拉韦），另一种形式每年注射两次（lenacapavir）；世界卫生组织建议将两者作为额外的暴露前预防选择。到目前为止，它们在埃及的可用性有限或不清楚；向您的医生或卫生部计划询问实际可用的内容。",
            "U=U：对艾滋病毒感染者进行持续治疗可以将病毒载量降低至不可检测的水平；虽然无法检测到的情况仍然存在，但病毒不会通过性传播。"
          ]
        }
      ],
      "callout": {
        "tone": "urgent",
        "title": "过去 72 小时内可能接触过吗？",
        "text": "不要等待症状出现或检测结果；立即在 WhatsApp 上联系我们 01155890128，评估是否需要 PEP。Merit 免费提供 PEP。每一小时都很重要。"
      },
      "testNameCopy": [
        {
          "label": "核酸检测",
          "value": "HIV NAT"
        },
        {
          "label": "实验室抗原/抗体检测",
          "value": "HIV Ag/Ab（第四代）"
        }
      ],
      "sourceIds": [
        "cdc-hiv-testing",
        "cdc-pep",
        "cdc-pep-2025"
      ],
      "symptomTags": [
        "rash",
        "ulcers-blisters",
        "asymptomatic"
      ],
      "readingMinutes": 4,
      "searchKeywords": "HIV 人类免疫缺陷病毒 艾滋病免疫力 CD4 发烧 皮疹 腺体肿胀 盗汗 体重减轻 PrEP PEP 2-1-1 U=U 窗口 10 33 14 28 56 NAT PCR 快速家庭测试 HIV human immunodeficiency virus AIDS immunity CD4 fever rash swollen glands night sweats weight loss PrEP PEP 2-1-1 U=U window 10 33 14 28 56 NAT PCR rapid home test"
    },
    {
      "id": "hav",
      "slug": "hav",
      "category": "viral",
      "kicker": "病毒感染",
      "title": "甲型肝炎",
      "englishTag": "HAV",
      "shortLabel": "甲型肝炎",
      "icon": "activity",
      "isInfection": true,
      "summary": "通过粪口途径传播的肝脏病毒感染，包括一些性行为（例如口肛接触）或食用被病毒污染的食物或饮用水。",
      "subsections": [
        {
          "title": "可能的症状",
          "paragraphs": [
            "有些人根本没有任何症状，或者症状可能包括："
          ],
          "bullets": [
            "疲劳和全身无力。",
            "恶心、呕吐或食欲不振。",
            "腹部疼痛或不适。",
            "发烧。",
            "尿液颜色深或皮肤和眼睛发黄（黄疸）。"
          ]
        },
        {
          "title": "测试",
          "paragraphs": [
            "仅凭症状无法区分甲型肝炎和其他病毒性肝炎，诊断需要验血。"
          ],
          "bullets": [
            "IgM 抗 HAV：其在血液中的存在意味着最近或当前感染。",
            "总抗-HAV：其存在且无 IgM 抗-HAV 意味着对过去感染或疫苗接种的免疫力，而不是对当前感染的免疫力。"
          ],
          "note": {
            "tone": "note",
            "text": "医生还可能要求进行肝酶和胆红素检测，在某些情况下还要求进行病毒 PCR 检测；结果与接触史和症状一起解释。"
          }
        },
        {
          "title": "治疗",
          "paragraphs": [
            "甲型肝炎尚无特异性抗病毒治疗方法；治疗是支持性的：休息、足够的液体和均衡的营养。"
          ],
          "bullets": [
            "避免使用可能影响肝脏的不必要药物，包括扑热息痛（对乙酰氨基酚）。",
            "恢复可能需要数周或数月；大多数人完全康复并获得终身免疫力。",
            "仅在病情严重或急性肝功能衰竭时才需要住院治疗。"
          ],
          "note": {
            "tone": "note",
            "text": "接触者可能需要在暴露后两周内给予暴露后预防（疫苗和/或免疫球蛋白）；请咨询护理人员。"
          }
        },
        {
          "title": "预防",
          "paragraphs": [
            "有效的疫苗可预防甲型肝炎。疫苗接种、良好洗手和使用适当的屏障是最重要的保护手段。"
          ]
        }
      ],
      "testNameCopy": [
        {
          "label": "甲型肝炎测试",
          "value": "抗 HAV IgM / 总"
        }
      ],
      "sourceIds": [
        "who-hav",
        "cdc-hav",
        "cdc-hepatitis-sex"
      ],
      "symptomTags": [
        "pain",
        "asymptomatic"
      ],
      "readingMinutes": 2,
      "searchKeywords": "甲型肝炎HAV病毒粪口黄疸黑尿恶心疫苗 hepatitis A HAV virus faecal-oral jaundice dark urine nausea vaccine"
    },
    {
      "id": "hbv",
      "slug": "hbv",
      "category": "viral",
      "kicker": "病毒感染",
      "title": "乙型肝炎",
      "englishTag": "HBV",
      "shortLabel": "乙型肝炎",
      "icon": "activity",
      "isInfection": true,
      "summary": "一种感染肝脏的病毒；感染可以是急性或慢性的。它通过血液、精液和一些体液传播，包括性接触，也可以在分娩过程中从母亲传给孩子。",
      "subsections": [
        {
          "title": "可能的症状",
          "paragraphs": [
            "许多急性或慢性感染者根本没有任何症状。如果出现急性症状，可能包括："
          ],
          "bullets": [
            "皮肤或眼白泛黄（黄疸）。",
            "尿液颜色深，粪便颜色浅。",
            "严重疲劳和全身无力。",
            "食欲不振。",
            "恶心或呕吐。",
            "腹部疼痛或不适，尤其是右上侧。",
            "发烧和关节疼痛。"
          ]
        },
        {
          "title": "检测和疫苗接种",
          "paragraphs": [
            "通过适当的血液检查进行诊断，医生可能会要求 HBsAg、抗 HBc 和抗 HBs 等标志物来确定感染和免疫状态。",
            "无症状并不能阻止病毒传播，这就是为什么检测和疫苗接种很重要。"
          ]
        },
        {
          "title": "治疗",
          "paragraphs": [
            "急性乙型肝炎没有特效治疗方法。慢性感染可以口服抗病毒药物治疗，例如替诺福韦或恩替卡韦，由医生决定是否需要以及持续多长时间。"
          ],
          "bullets": [
            "大多数开始治疗慢性感染的人都会终生坚持治疗。",
            "2024 年世界卫生组织指南扩大了需要治疗的人群；据估计，超过一半的慢性感染者可能符合治疗标准。",
            "在埃及，国家病毒性肝炎控制委员会（NCCVH）的治疗中心免费提供乙型肝炎治疗，患者无需分担费用。"
          ],
          "note": {
            "tone": "note",
            "text": "治疗通常不会消除病毒，但可以减少肝损伤及其并发症，并且仅在医疗随访下开始或停止。"
          }
        }
      ],
      "callout": {
        "tone": "safe",
        "title": "主要预防：接种疫苗",
        "text": "安全有效的疫苗可以预防乙型肝炎，与避免共用针头和污染设备以及使用屏障方法一样，是主要的预防手段。"
      },
      "testNameCopy": [
        {
          "label": "乙型肝炎标志物检测",
          "value": "HBsAg / 抗 HBc / 抗 HBs"
        }
      ],
      "sourceIds": [
        "cdc-hbv-symptoms",
        "cdc-hepatitis-sex"
      ],
      "symptomTags": [
        "pain",
        "asymptomatic"
      ],
      "readingMinutes": 2,
      "searchKeywords": "乙型肝炎 HBV 症状 黄疸 深色尿液 苍白大便 恶心呕吐 腹痛 疲劳 关节发热 疫苗 HBsAg 抗 HBc 抗 HBs hepatitis B HBV symptoms jaundice dark urine pale stool nausea vomiting abdominal pain fatigue joints fever vaccine HBsAg anti-HBc anti-HBs"
    },
    {
      "id": "hcv",
      "slug": "hcv",
      "category": "viral",
      "kicker": "病毒感染",
      "title": "丙型肝炎",
      "englishTag": "HCV",
      "shortLabel": "丙型肝炎",
      "icon": "activity",
      "isInfection": true,
      "summary": "一种感染肝脏并主要通过受污染的血液传播的病毒，例如共用注射设备或未经消毒的尖锐器械。性传播是可能的，但不如乙型肝炎常见。",
      "subsections": [
        {
          "title": "可能的症状",
          "paragraphs": [
            "大多数人多年来都没有任何症状。当出现急性症状时，它们可能包括："
          ],
          "bullets": [
            "疲劳或全身无力。",
            "食欲不振、恶心或呕吐。",
            "腹痛。",
            "发烧或关节疼痛。",
            "尿液颜色深或粪便颜色浅。",
            "皮肤和眼睛泛黄。"
          ]
        },
        {
          "title": "检测、治疗和预防",
          "paragraphs": [
            "检测通常从抗 HCV 抗体开始，如果呈阳性，则使用 HCV RNA 检测来显示是否存在活动性感染。",
            "在许多情况下，现代口腔治疗可以治愈 95% 以上的病例。目前还没有批准的丙型肝炎疫苗；预防意味着避免共用注射设备和受血液污染的仪器。"
          ]
        }
      ],
      "callout": {
        "tone": "note",
        "title": "关于性传播的说明",
        "text": "丙型肝炎性传播的可能性随着涉及血液接触的行为（例如割伤、流血或某些其他感染）而增加。"
      },
      "testNameCopy": [
        {
          "label": "抗体测试",
          "value": "抗 HCV"
        },
        {
          "label": "确认活动性感染",
          "value": "HCV RNA"
        }
      ],
      "sourceIds": [
        "who-hcv",
        "cdc-hepatitis-sex"
      ],
      "symptomTags": [
        "pain",
        "asymptomatic"
      ],
      "readingMinutes": 2,
      "searchKeywords": "丙型肝炎 HCV 症状 疲劳 恶心 腹痛 尿色深 尿色苍白 大便黄疸 血液 共享针头 抗 HCV HCV RNA hepatitis C HCV symptoms fatigue nausea abdominal pain dark urine pale stool jaundice blood shared needles Anti-HCV HCV RNA"
    },
    {
      "id": "mpox",
      "slug": "mpox",
      "category": "viral",
      "kicker": "病毒感染",
      "title": "Mpox",
      "englishTag": "Mpox",
      "shortLabel": "Mpox",
      "icon": "circle-dot",
      "isInfection": true,
      "summary": "一种病毒感染，通过与感染者的皮疹、水疱或体液直接亲密接触（包括性接触）传播。",
      "subsections": [
        {
          "title": "可能的症状",
          "bullets": [
            "皮疹、水疱或溃疡（可能出现在生殖器、肛门、面部、手或胸部周围）。",
            "发烧（体温升高）。",
            "淋巴结肿大。",
            "有时头痛、肌肉酸痛和疲劳。"
          ]
        },
        {
          "title": "测试和预防",
          "paragraphs": [
            "通常通过直接从水疱或皮疹中取出拭子进行实验室检测来诊断。针对某些高危人群存在针对 MPOX 的疫苗。"
          ]
        },
        {
          "title": "治疗",
          "paragraphs": [
            "目前尚无抗病毒治疗方法被证明对 MPOX 有效；主要治疗是支持性治疗：控制疼痛和发烧、充足的营养和液体、皮肤护理、预防继发细菌感染和治疗任何伴随感染。"
          ],
          "bullets": [
            "可根据需要使用扑热息痛、布洛芬等止痛药、退烧药。",
            "一些抗病毒药物已在一些国家获得紧急使用授权，并正在研究中进行评估；它们在医疗监督下用于严重或高危病例。",
            "严重病例，例如眼睛、大脑或心脏受累，或皮疹广泛或不断生长，或免疫力严重减弱或晚期艾滋病毒，需要住院治疗。",
            "疫苗接种可降低接触前感染的风险，并且可以在接触后的第一天内（如果没有出现症状，最多 14 天）向接触者接种。"
          ],
          "note": {
            "tone": "note",
            "text": "最好去看专科医生进行诊断和后续治疗，特别是出现大面积皮疹、剧烈疼痛或细菌感染迹象时。"
          }
        }
      ],
      "callout": {
        "tone": "note",
        "text": "避免皮肤直接接触任何不明原因的皮疹或水泡，并咨询医疗保健提供者进行评估。"
      },
      "sourceIds": [
        "who-mpox",
        "cdc-mpox"
      ],
      "symptomTags": [
        "rash",
        "ulcers-blisters",
        "pain"
      ],
      "readingMinutes": 2,
      "searchKeywords": "mpox 猴痘皮疹水泡发烧淋巴结肿大疫苗皮肤接触 mpox monkeypox rash blisters fever swollen lymph nodes vaccine skin contact"
    },
    {
      "id": "syphilis",
      "slug": "syphilis",
      "category": "bacterial",
      "kicker": "细菌感染",
      "title": "梅毒",
      "englishTag": "Syphilis",
      "shortLabel": "梅毒",
      "icon": "circle-dot-dashed",
      "isInfection": true,
      "summary": "梅毒螺旋体引起的细菌感染。它主要通过阴道性交、肛交或口交时直接接触梅毒溃疡而传播，并且可以在怀孕期间从母亲传染给胎儿。",
      "subsections": [
        {
          "title": "阶段和症状",
          "bullets": [
            "第一阶段：细菌进入处通常无痛、相对较硬的溃疡，可能位于生殖器、肛门或口腔。溃疡可能会自行消失，但这并不意味着感染已经清除。",
            "第二阶段：手掌和足底可能出现皮疹，有时伴有腺体肿胀、发烧、喉咙痛、疲劳或斑状脱发。",
            "潜伏期：无明显症状，但测试仍表明感染。",
            "晚期：未经治疗可能在数年后发生，并可能影响心脏、血管或神经系统。"
          ]
        },
        {
          "title": "诊断和治疗",
          "paragraphs": [
            "诊断通常依赖于血液检查（例如 RPR 或 VDRL）以及适当的确认测试，然后由医生确定分期和治疗。青霉素是主要治疗方法，计划因阶段、怀孕和健康状况而异。感染是可以治愈的，但治疗前发生的损害可能无法完全逆转。",
            "治疗和随访最好由专科医生进行，因为青霉素过敏是可能的；在这种情况下，医生会开出合适的替代方案。"
          ]
        }
      ],
      "callout": {
        "tone": "urgent",
        "title": "重要警告：眼睛、耳朵和神经",
        "text": "梅毒可在任何阶段影响眼睛、耳朵或神经系统，并可能导致视力或听力突然改变、严重头痛或神经系统症状。这些情况需要立即进行医疗评估。"
      },
      "testNameCopy": [
        {
          "label": "梅毒测试",
          "value": "RPR / VDRL"
        }
      ],
      "sourceIds": [
        "who-syphilis"
      ],
      "symptomTags": [
        "ulcers-blisters",
        "rash",
        "asymptomatic"
      ],
      "readingMinutes": 3,
      "searchKeywords": "梅毒密螺旋体无痛性溃疡皮疹手掌足底腺体潜伏期神经眼听力RPR VDRL青霉素 syphilis Treponema painless ulcer rash palms soles glands latent stage nerves eye hearing RPR VDRL penicillin"
    },
    {
      "id": "hpv",
      "slug": "hpv",
      "category": "viral",
      "kicker": "病毒感染",
      "title": "人乳头瘤病毒 (HPV)",
      "englishTag": "HPV",
      "shortLabel": "HPV",
      "icon": "dna",
      "isInfection": true,
      "summary": "一大类病毒，其中某些类型通过性行为和亲密皮肤接触传播。大多数感染不会引起任何症状，并且在大多数情况下会在两年内自行消失或无法检测到。",
      "subsections": [
        {
          "title": "症状和体征",
          "bullets": [
            "大多数感染没有症状或明显迹象。",
            "可能出现小型或多发性生殖器疣，扁平或凸起，有时呈菜花状。",
            "疣可能出现在生殖器或肛门周围，有时出现在口腔或喉咙中。",
            "其他高危类型可引起可能发展为癌症的细胞变化，例如宫颈癌和肛门癌以及某些口腔和咽喉癌；这些变化通常不会引起早期症状。"
          ],
          "note": {
            "tone": "safe",
            "text": "患有尖锐湿疣并不一定意味着患有高危致癌类型；引起疣的类型通常与高风险类型不同。"
          }
        },
        {
          "title": "治疗和预防",
          "paragraphs": [
            "没有药物可以直接清除病毒。疣可以通过冷冻、烧灼或医生开的外用药物来治疗，治疗后疣可能会复发。加德西 (Gardasil) 等疫苗可预防重要的 HPV 类型，但不能治疗现有感染。没有一种单一的经批准的测试可以检测每个人的所有 HPV 类型；根据年龄和当地指南进行宫颈筛查。"
          ]
        }
      ],
      "sourceIds": [
        "cdc-hpv"
      ],
      "symptomTags": [
        "rash",
        "asymptomatic"
      ],
      "readingMinutes": 3,
      "searchKeywords": "HPV人乳头瘤病毒尖锐湿疣花椰菜肿块疫苗Gardasil宫颈癌 HPV human papillomavirus genital warts cauliflower bumps vaccine Gardasil cervical cancer"
    },
    {
      "id": "herpes",
      "slug": "herpes",
      "category": "viral",
      "kicker": "病毒感染",
      "title": "单纯疱疹",
      "englishTag": "HSV-1 / HSV-2",
      "shortLabel": "疱疹",
      "icon": "circle-dot",
      "isInfection": true,
      "summary": "一种常见病毒，有两种主要类型：HSV-1 主要与口腔疱疹有关，HSV-2 主要与生殖器疱疹有关，但两者都可以感染口腔或生殖器。病毒在神经中保持休眠状态，并可能重新激活。",
      "subsections": [
        {
          "title": "可能的症状",
          "bullets": [
            "口腔、生殖器或肛门周围出现小而疼痛的水泡簇。",
            "水泡变成浅溃疡，然后愈合。",
            "溃疡出现前出现瘙痒、刺痛或烧灼感。",
            "如果疮口靠近尿道口，则排尿时疼痛。",
            "第一次发作时可能会出现发烧、全身疼痛、头痛和淋巴结肿大。",
            "发作可能会重复发生，并且随着时间的推移，发作通常会变得更短或不那么严重。"
          ],
          "note": {
            "tone": "info",
            "text": "许多人没有明显的症状，即使没有明显的溃疡，病毒也可以传播，尽管在发作期间传播的风险较高。"
          }
        },
        {
          "title": "诊断、治疗和预防",
          "paragraphs": [
            "直接从活动性溃疡或水疱中采集的 PCR 拭子是确认疱疹诊断的最重要方法之一。",
            "阿昔洛韦或伐昔洛韦等抗病毒药物可以减少发作的时间和频率以及传播的机会，但它们不能消除病毒。当出现溃疡或警告症状时，避免性接触或口腔接触，并使用屏障方法，确保它们不会覆盖可能携带病毒的所有皮肤。"
          ]
        }
      ],
      "testNameCopy": [
        {
          "label": "活动性溃疡的疱疹拭子",
          "value": "HSV PCR 拭子"
        }
      ],
      "sourceIds": [
        "cdc-herpes"
      ],
      "symptomTags": [
        "ulcers-blisters",
        "burning-urine",
        "pain",
        "asymptomatic"
      ],
      "readingMinutes": 3,
      "searchKeywords": "疱疹 HSV 单纯疱疹 口腔生殖器溃疡 水泡 疼痛瘙痒 烧灼感 刺痛 发热 腺体 PCR 阿昔洛韦 伐昔洛韦 herpes HSV herpes simplex oral genital ulcers blisters pain itching burning tingling fever glands PCR acyclovir valacyclovir"
    },
    {
      "id": "chlamydia",
      "slug": "chlamydia",
      "category": "bacterial",
      "kicker": "细菌感染",
      "title": "衣原体",
      "englishTag": "Chlamydia",
      "shortLabel": "衣原体",
      "icon": "circle-dot-dashed",
      "isInfection": true,
      "summary": "由沙眼衣原体引起的细菌感染，可能影响子宫颈、尿道、直肠或咽喉。许多人没有任何症状。",
      "subsections": [
        {
          "title": "可能的症状",
          "bullets": [
            "女性：阴道分泌物异常、排尿时有烧灼感、经间或性交后出血、下腹疼痛或性交时疼痛。",
            "男性：阴茎分泌物、排尿时有烧灼感、一侧或双侧睾丸疼痛或肿胀，这种情况较少见。",
            "直肠感染：肛门疼痛、分泌物或出血，可能没有任何症状。",
            "喉咙感染：常无症状，有时喉咙痛。"
          ],
          "note": {
            "tone": "note",
            "text": "如果不及时治疗，可能会导致一些女性盆腔炎和生育并发症，并可能导致男性附睾炎。"
          }
        },
        {
          "title": "诊断和治疗",
          "paragraphs": [
            "通常使用核酸扩增测试（NAAT）。样本应从暴露部位（生殖器、直肠或喉咙）采集，因为如果存在口腔或肛门暴露，仅进行尿液检测并不总是足够的。",
            "衣原体可以用医生选择的抗生素治疗。需要时应对伴侣进行评估和治疗，并且在按照医生指示完成治疗之前应避免性行为。"
          ]
        }
      ],
      "testNameCopy": [
        {
          "label": "衣原体测试",
          "value": "衣原体 NAAT"
        }
      ],
      "sourceIds": [
        "cdc-chlamydia"
      ],
      "symptomTags": [
        "discharge",
        "burning-urine",
        "pain",
        "asymptomatic"
      ],
      "readingMinutes": 2,
      "searchKeywords": "沙眼衣原体分泌物 烧灼感 排尿 睾丸疼痛 盆腔疼痛 月经间期出血 直肠疼痛 直肠出血 NAAT 拭子 chlamydia trachomatis discharge burning urination testicular pain pelvic pain bleeding between periods rectal pain rectal bleeding NAAT swab"
    },
    {
      "id": "gonorrhea",
      "slug": "gonorrhea",
      "category": "bacterial",
      "kicker": "细菌感染",
      "title": "淋病",
      "englishTag": "Gonorrhea",
      "shortLabel": "淋病",
      "icon": "circle-dot-dashed",
      "isInfection": true,
      "summary": "由淋病奈瑟菌引起的细菌感染，可能影响生殖器、直肠、喉咙和眼睛。可能没有任何症状，尤其是某些宫颈或咽喉感染。",
      "subsections": [
        {
          "title": "可能的症状",
          "bullets": [
            "男性：阴茎排出白色、黄色或绿色的分泌物，排尿时有烧灼感或疼痛，有时睾丸疼痛或肿胀。",
            "女性：阴道分泌物增多或改变、排尿时有烧灼感、经间或性交后出血、下腹部或骨盆疼痛。",
            "直肠：有分泌物、瘙痒、疼痛、出血或大便时疼痛。",
            "喉咙：可能会出现喉咙发炎或疼痛，但感染往往没有症状。"
          ],
          "note": {
            "tone": "note",
            "text": "未经治疗的感染可导致盆腔炎或生育并发症，并且很少会扩散到血液或关节。抗生素耐药性正在增加，因此不要单独使用抗生素。"
          }
        },
        {
          "title": "诊断和治疗",
          "paragraphs": [
            "通常从暴露部位（生殖器、喉咙或直肠）诊断为 NAAT；仅进行尿检并不总是足够的。医生根据最新的指南和耐药模式确定治疗方案，还可能需要进行衣原体检测。"
          ]
        }
      ],
      "testNameCopy": [
        {
          "label": "淋病测试",
          "value": "淋病 NAAT"
        }
      ],
      "sourceIds": [
        "cdc-gonorrhea"
      ],
      "symptomTags": [
        "discharge",
        "burning-urine",
        "pain",
        "asymptomatic"
      ],
      "readingMinutes": 2,
      "searchKeywords": "淋病 淋病 奈瑟菌 脓性分泌物 黄绿色 烧灼排尿 睾丸 骨盆 直肠出血 咽喉痛 眼睛 抗生素耐药性 NAAT gonorrhoea gonorrhea Neisseria purulent discharge yellow green burning urination testicle pelvis rectal bleeding sore throat eye antibiotic resistance NAAT"
    },
    {
      "id": "mgen",
      "slug": "mgen",
      "category": "bacterial",
      "kicker": "细菌感染",
      "title": "生殖器支原体",
      "englishTag": "Mycoplasma genitalium",
      "shortLabel": "支原体",
      "icon": "circle-dot-dashed",
      "isInfection": true,
      "summary": "一种可能影响子宫颈或尿道，并可能影响直肠的细菌。它主要通过阴道或肛交传播，口腔传播的作用尚未确定。",
      "subsections": [
        {
          "title": "可能的症状",
          "bullets": [
            "阴道或阴茎分泌物。",
            "小便时有灼烧感或疼痛。",
            "某些女性在性交后或经期之间出血。",
            "在某些情况下出现骨盆疼痛或宫颈炎的体征。",
            "许多感染不会引起任何症状。"
          ]
        }
      ],
      "callout": {
        "tone": "note",
        "title": "关于检测和治疗的重要说明",
        "text": "当存在医学原因时，会使用分子测试。该细菌可能对某些抗生素有耐药性，因此医生必须确定治疗方案；不建议随机检测或自我治疗。"
      },
      "testNameCopy": [
        {
          "label": "支原体检测",
          "value": "生殖器 NAAT"
        }
      ],
      "sourceIds": [
        "cdc-mgen"
      ],
      "symptomTags": [
        "discharge",
        "burning-urine",
        "pain",
        "asymptomatic"
      ],
      "readingMinutes": 2,
      "searchKeywords": "生殖器支原体 生殖器支原体 Mgen 分泌物烧灼排尿出血 性交后宫颈尿道抗生素耐药 genital mycoplasma Mycoplasma genitalium Mgen discharge burning urination bleeding after sex cervix urethra antibiotic resistance"
    },
    {
      "id": "chancroid",
      "slug": "chancroid",
      "category": "bacterial",
      "kicker": "一种不太常见的细菌感染",
      "title": "软下疳",
      "englishTag": "Chancroid",
      "shortLabel": "软下疳",
      "icon": "circle-dot-dashed",
      "isInfection": true,
      "summary": "一种不太常见的细菌感染，通过性接触传播，通常表现为疼痛的生殖器溃疡，可能伴有腹股沟淋巴结疼痛肿胀。",
      "callout": {
        "tone": "info",
        "text": "任何生殖器溃疡都需要进行医学评估和检查，因为仅凭溃疡的外观无法区分软下疳与梅毒和疱疹。"
      },
      "sourceIds": [
        "who-sti"
      ],
      "symptomTags": [
        "ulcers-blisters",
        "pain"
      ],
      "readingMinutes": 1,
      "searchKeywords": "软下疳疼痛性溃疡淋巴结肿大生殖器溃疡 chancroid painful ulcer swollen lymph nodes genital ulcer"
    },
    {
      "id": "lgv",
      "slug": "lgv",
      "category": "bacterial",
      "kicker": "一种不太常见的细菌感染",
      "title": "性病淋巴肉芽肿 (LGV)",
      "englishTag": "LGV",
      "shortLabel": "LGV",
      "icon": "circle-dot-dashed",
      "isInfection": true,
      "summary": "由某些类型的衣原体细菌引起的细菌感染。它可能会导致小的暂时性生殖器溃疡，或淋巴结肿胀和疼痛，或直肠炎症、疼痛或分泌物。",
      "callout": {
        "tone": "info",
        "text": "任何持续的肛门疼痛或淋巴结肿胀都需要医学评估和专科检查，因为仅凭外观和症状并不能确定原因。"
      },
      "sourceIds": [
        "who-sti",
        "cdc-chlamydia"
      ],
      "symptomTags": [
        "ulcers-blisters",
        "pain",
        "discharge"
      ],
      "readingMinutes": 1,
      "searchKeywords": "LGV 性病淋巴肉芽肿 衣原体 直肠炎 肛门疼痛 腺体肿大 LGV lymphogranuloma venereum chlamydia proctitis anal pain swollen glands"
    },
    {
      "id": "trich",
      "slug": "trich",
      "category": "parasitic",
      "kicker": "寄生虫感染",
      "title": "滴虫病",
      "englishTag": "Trichomoniasis",
      "shortLabel": "滴虫病",
      "icon": "bug",
      "isInfection": true,
      "summary": "一种由阴道毛滴虫引起的寄生虫感染，主要通过性接触传播。大多数人没有任何症状。",
      "subsections": [
        {
          "title": "可能的症状",
          "bullets": [
            "女性：阴道分泌物可能增多、稀薄或呈黄色/绿色，有时有明显气味；生殖器部位发痒、发红或疼痛；小便时有灼烧感或性交时疼痛。",
            "男性：阴茎内部瘙痒或刺激，排尿或射精后有灼烧感，或阴茎有分泌物。"
          ]
        },
        {
          "title": "测试",
          "paragraphs": [
            "滴虫病通过样本或拭子（例如 NAAT）进行实验室检测来诊断，同时也可以进行其他性传播感染的检测。"
          ]
        },
        {
          "title": "治疗",
          "paragraphs": [
            "症状可能会反复出现，并且如果不治疗，感染可能会持续存在。可以使用医生开的抗寄生虫药物进行治疗，并对伴侣进行评估以避免再次感染。"
          ]
        }
      ],
      "sourceIds": [
        "cdc-trich"
      ],
      "symptomTags": [
        "discharge",
        "burning-urine",
        "pain",
        "asymptomatic"
      ],
      "readingMinutes": 2,
      "searchKeywords": "滴虫病 毛滴虫寄生虫 泡沫性分泌物 腥味 瘙痒 红肿烧灼 小便疼痛 射精 trichomoniasis trichomonas parasite frothy discharge fishy odour itching redness burning urination pain ejaculation"
    },
    {
      "id": "other",
      "slug": "other",
      "category": "parasitic",
      "kicker": "寄生虫和皮肤感染",
      "title": "可能与性接触有关的其他感染",
      "englishTag": "Lice / Scabies / Molluscum",
      "shortLabel": "其他皮肤感染",
      "icon": "bug",
      "isInfection": true,
      "summary": "除了主要感染之外，寄生虫和皮肤病也可以在亲密的皮肤接触过程中传播，尽管并非所有这些都仅限于性传播。",
      "subsections": [
        {
          "title": "阴虱",
          "paragraphs": [
            "生活在阴毛中的小昆虫，可以通过亲密的身体接触或有时通过共用衣服和床上用品传播。主要症状是剧烈瘙痒以及头发上附着昆虫或小虫卵。治疗需要按照药剂师或医生的指示进行专门的准备和清洗衣服和床上用品。"
          ]
        },
        {
          "title": "疥疮",
          "paragraphs": [
            "由钻入皮肤表层的微小螨虫引起。它主要通过直接、长时间的皮肤接触传播，并且可能在性行为期间发生。它会引起剧烈瘙痒，夜间情况更严重，并导致手指之间或手腕、腰部和生殖器周围出现皮疹或细纹。受影响者和密切接触者需要同时进行评估和治疗。"
          ]
        },
        {
          "title": "传染性软疣",
          "paragraphs": [
            "一种病毒性皮肤感染，会导致小、圆形、光滑的肿块，通常有一个中央凹坑。它可以通过直接皮肤接触传播，包括性接触，但不限于性传播。"
          ]
        }
      ],
      "sourceIds": [
        "who-sti"
      ],
      "symptomTags": [
        "rash"
      ],
      "readingMinutes": 2,
      "searchKeywords": "其他感染 阴虱 疥疮 传染性软疣 夜痒 光滑肿块 other infections pubic lice scabies molluscum contagiosum night itching smooth bumps"
    },
    {
      "id": "lookalikes",
      "slug": "lookalikes",
      "category": "lookalikes",
      "kicker": "不一定是性传播的",
      "title": "类似于性传播感染的病症",
      "englishTag": "BV / Candidiasis / UTI",
      "shortLabel": "相似条件",
      "icon": "stethoscope",
      "summary": "一些常见症状，如排尿时分泌物、瘙痒或烧灼感，可能来自不一定是性传播的疾病。医学评估是区分它们的准确方法。",
      "subsections": [
        {
          "title": "细菌性阴道病 (BV)",
          "paragraphs": [
            "由阴道自然存在的细菌平衡紊乱引起，而不是传统意义上的性传播感染。它可能会导致异常分泌物或气味，并且可能没有任何症状。"
          ]
        },
        {
          "title": "念珠菌病（酵母/鹅口疮）",
          "paragraphs": [
            "一种常见的真菌感染，可能导致瘙痒、发红或异常分泌物。它不一定是性传播感染，可能与抗生素或荷尔蒙变化等多种因素有关。"
          ]
        },
        {
          "title": "尿路感染 (UTI)",
          "paragraphs": [
            "可能会导致排尿时烧灼感、频繁尿意或下腹部疼痛，以及类似衣原体或淋病的症状。它不一定是性传播的，通常需要尿液检查和医疗评估。"
          ]
        }
      ],
      "callout": {
        "tone": "safe",
        "title": "令人安心的提醒",
        "text": "烧灼感、瘙痒或分泌物并不自动意味着性传播感染。冷静的医疗检查有助于确定正确的原因并获得正确的治疗。"
      },
      "symptomTags": [
        "discharge",
        "burning-urine",
        "pain"
      ],
      "readingMinutes": 2,
      "searchKeywords": "相似病症细菌性阴道病 BV 念珠菌病酵母菌鹅口疮尿路感染 UTI 烧灼尿瘙痒分泌物 look-alike conditions bacterial vaginosis BV candidiasis yeast thrush urinary tract infection UTI burning urine itching discharge"
    },
    {
      "id": "oral",
      "slug": "oral",
      "category": "basics",
      "kicker": "طريقة انتقال",
      "title": "الجنس الفموي والعدوى المنقولة جنسيًا",
      "englishTag": "Oral Sex & STIs",
      "shortLabel": "الجنس الفموي",
      "icon": "circle-dot",
      "summary": "يعتمد خطر انتقال العدوى على نوع الممارسة، ومكان وجود العدوى، ووجود تقرحات أو جروح في الفم أو الأعضاء التناسلية، واستخدام وسائل الحماية.",
      "paragraphs": [
        "الجنس الفموي (Oral Sex) هو أحد أشكال الممارسة الجنسية التي تتضمن استخدام الفم أو اللسان لتحفيز الأعضاء التناسلية أو منطقة الشرج لدى شخص آخر.",
        "هل يمكن أن تنتقل الأمراض عن طريق الجنس الفموي؟",
        "نعم. يمكن أن تنتقل مجموعة من العدوى المنقولة جنسيًا عن طريق الجنس الفموي، سواء من الفم إلى الأعضاء التناسلية أو العكس، وقد تحدث العدوى حتى في غياب أعراض واضحة لدى أحد الطرفين.",
        "يعتمد خطر انتقال العدوى على نوع الممارسة، ومكان وجود العدوى، ووجود تقرحات أو جروح في الفم أو الأعضاء التناسلية، واستخدام وسائل الحماية.",
        "ومن المهم معرفة أن الجنس الفموي لا يعني انعدام خطر العدوى، كما أن عدم ظهور أعراض لا يعني بالضرورة عدم وجود إصابة."
      ],
      "subsections": [
        {
          "title": "أولًا: أنواع العدوى التي يمكن انتقالها",
          "paragraphs": [
            "1. السيلان (Gonorrhea)",
            "يمكن أن تنتقل بكتيريا السيلان إلى الحلق أثناء ممارسة الجنس الفموي مع شخص مصاب. وقد تسبب التهاب الحلق، لكن معظم إصابات الحلق قد لا تظهر عليها أعراض.",
            "2. الزهري (Syphilis)",
            "ينتقل من خلال ملامسة قرحة الزهري الموجودة على الفم أو الأعضاء التناسلية. وقد تظهر قرحة غير مؤلمة في الفم أو الشفتين أو الأعضاء التناسلية.",
            "3. الهربس (Herpes – HSV-1 / HSV-2)",
            "ينتقل من خلال التلامس المباشر مع الجلد أو الأغشية المخاطية المصابة، وقد ينتقل حتى دون وجود قرح ظاهرة. ويمكن أن ينتقل الهربس الفموي إلى الأعضاء التناسلية والعكس.",
            "4. فيروس الورم الحليمي البشري (HPV)",
            "ينتقل عن طريق التلامس المباشر بين الأغشية المخاطية والجلد في المنطقة المصابة. بعض أنواعه تسبب ثآليل، وبعض الأنواع عالية الخطورة ترتبط بسرطانات الفم والبلعوم واللوزتين.",
            "5. الكلاميديا (Chlamydia)",
            "يمكن أن تصيب الحلق بعد ممارسة الجنس الفموي. وغالبًا لا تسبب أعراضًا واضحة، وقد تنتقل من الحلق إلى الأعضاء التناسلية.",
            "6. فيروس نقص المناعة البشرية (HIV)",
            "احتمال انتقال HIV عن طريق الجنس الفموي منخفض للغاية مقارنة بالجنس الشرجي أو المهبلي، ولا يُعتبر طريقًا شائعًا للانتقال. لا ينبغي الخلط بين انخفاض الاحتمال واستحالة الانتقال."
          ]
        },
        {
          "title": "ثانيًا: عدوى أخرى مرتبطة بالجنس الفموي الشرجي",
          "paragraphs": [
            "عند ممارسة الجنس الفموي مع منطقة الشرج (Anilingus)، يمكن انتقال عدوى إضافية، منها:"
          ],
          "table": {
            "headers": [
              "العدوى",
              "طريقة الانتقال"
            ],
            "rows": [
              [
                "التهاب الكبد A",
                "التعرض للتلوث البرازي"
              ],
              [
                "التهاب الكبد B",
                "التعرض لسوائل الجسم والاتصال الجنسي"
              ],
              [
                "الشيغيلا (Shigella)",
                "انتقال البكتيريا من التلوث البرازي"
              ],
              [
                "السالمونيلا (Salmonella)",
                "انتقال بكتيري عن طريق التلوث البرازي"
              ],
              [
                "الجيارديا (Giardia)",
                "انتقال الطفيليات عن طريق التلوث البرازي"
              ],
              [
                "الإشريكية القولونية (E. coli)",
                "انتقال بعض السلالات عن طريق التلوث البرازي"
              ]
            ]
          }
        },
        {
          "title": "ثالثًا: هل يختلف خطر العدوى حسب نوع الممارسة؟",
          "table": {
            "headers": [
              "الممارسة",
              "العدوى المحتملة"
            ],
            "rows": [
              [
                "الفم مع القضيب (Fellatio)",
                "السيلان، الكلاميديا، الزهري، الهربس، HPV"
              ],
              [
                "الفم مع المهبل (Cunnilingus)",
                "الهربس، الزهري، HPV، السيلان"
              ],
              [
                "الفم مع الشرج (Anilingus)",
                "التهاب الكبد A وB، الطفيليات، والعدوى البكتيرية المعوية"
              ]
            ]
          },
          "paragraphs": [
            "هذه القائمة لا تعني أن جميع العدوى تنتقل بنفس الاحتمالية في كل ممارسة."
          ]
        },
        {
          "title": "رابعًا: أعراض العدوى التي يجب الانتباه إليها",
          "paragraphs": [
            "قد تظهر بعض الأعراض بعد التعرض للعدوى، ومنها:"
          ],
          "bullets": [
            "التهاب الحلق المستمر أو المتكرر.",
            "تقرحات أو بثور داخل الفم أو حول الشفتين.",
            "بقع أو تغيرات غير معتادة في الفم.",
            "تضخم الغدد الليمفاوية في الرقبة.",
            "إفرازات غير طبيعية من الأعضاء التناسلية.",
            "ظهور تقرحات أو ثآليل في المنطقة التناسلية.",
            "طفح جلدي غير مفسر."
          ],
          "note": {
            "tone": "note",
            "title": "تنبيه",
            "text": "غياب الأعراض لا يستبعد وجود العدوى، ولا يمكن تشخيص أي عدوى من الأعراض وحدها."
          }
        },
        {
          "title": "خامسًا: كيف تقلل خطر الإصابة؟",
          "paragraphs": [
            "استخدام الواقي الذكري",
            "استخدام الواقي الذكري أثناء الجنس الفموي مع القضيب يقلل احتمالية انتقال العديد من العدوى.",
            "الحاجز الفموي (Dental Dam)",
            "حاجز رقيق من اللاتكس أو السيليكون يُستخدم أثناء الجنس الفموي المهبلي أو الشرجي لتقليل التلامس المباشر.",
            "التطعيمات الوقائية",
            "الحصول على تطعيم التهاب الكبد B ولقاح HPV وفقًا للتوصيات الطبية.",
            "الفحص الدوري",
            "إجراء الفحوصات المناسبة حسب نوع التعرض، بما فيها مسحة الحلق عند الاشتباه في السيلان أو الكلاميديا.",
            "ويُفضل تجنب الممارسة عند وجود تقرحات أو بثور أو نزيف في الفم أو الأعضاء التناسلية، إلى حين التقييم الطبي."
          ]
        },
        {
          "title": "سادسًا: ما الفحوصات المناسبة بعد التعرض؟",
          "table": {
            "headers": [
              "العدوى",
              "الفحص المناسب"
            ],
            "rows": [
              [
                "السيلان",
                "مسحة حلق باستخدام NAAT"
              ],
              [
                "الكلاميديا",
                "مسحة حلق باستخدام NAAT"
              ],
              [
                "الزهري",
                "تحليل دم (RPR/VDRL مع اختبار تأكيدي)"
              ],
              [
                "الهربس",
                "مسحة PCR من القرحة النشطة عند وجودها"
              ],
              [
                "HPV",
                "التقييم السريري حسب موضع الإصابة؛ لا يوجد فحص مسح روتيني معتمد للفم"
              ],
              [
                "HIV",
                "تحليل الجيل الرابع Ag/Ab حسب توقيت التعرض"
              ],
              [
                "التهاب الكبد B",
                "تحاليل HBsAg وAnti-HBs وAnti-HBc حسب الحالة"
              ],
              [
                "التهاب الكبد A",
                "تحاليل مناسبة عند الاشتباه في الإصابة"
              ]
            ]
          },
          "note": {
            "tone": "info",
            "title": "معلومة مهمة",
            "text": "عند إجراء فحص بعد الجنس الفموي، يجب إبلاغ الطبيب بنوع التعرض؛ لأن تحليل البول أو مسحة الأعضاء التناسلية وحدهما لا يستبعدان وجود عدوى في الحلق."
          }
        },
        {
          "title": "سابعًا: مفاهيم خاطئة شائعة",
          "table": {
            "headers": [
              "الاعتقاد",
              "الحقيقة"
            ],
            "rows": [
              [
                "الجنس الفموي لا ينقل الأمراض",
                "غير صحيح، يمكن أن ينقل عدة عدوى"
              ],
              [
                "لا توجد عدوى دون أعراض",
                "غير صحيح"
              ],
              [
                "غسل الفم بعد الممارسة يمنع العدوى",
                "لا توجد أدلة تثبت أنه يمنع انتقال العدوى"
              ],
              [
                "HIV ينتقل بسهولة عن طريق الجنس الفموي",
                "غير صحيح، الاحتمال منخفض للغاية"
              ],
              [
                "الواقي الذكري يحمي من جميع العدوى بنسبة 100%",
                "غير صحيح، بعض العدوى تنتقل عبر الجلد غير المغطى"
              ],
              [
                "لا يمكن الإصابة بالسيلان في الحلق",
                "غير صحيح"
              ]
            ]
          }
        },
        {
          "title": "المصادر الطبية المعتمدة",
          "links": [
            {
              "label": "CDC – About STI Risk and Oral Sex",
              "url": "https://www.cdc.gov/sti/about/about-sti-risk-and-oral-sex.html"
            },
            {
              "label": "CDC – HIV Risk Reduction Tool",
              "url": "https://hivrisk.cdc.gov/can-i-get-or-transmit-hiv-from/?mid=oral-sex-3"
            },
            {
              "label": "WHO – Sexually Transmitted Infections",
              "url": "https://www.who.int/news-room/fact-sheets/detail/sexually-transmitted-infections-(stis)"
            },
            {
              "label": "International Society for Sexual Medicine – Oral Sex and STI Risks",
              "url": "https://www.issm.info/sexual-health-qa/what-are-the-risks-of-contracting-sexually-transmitted-infections-through-oral-sex"
            }
          ]
        }
      ],
      "sourceIds": [
        "cdc-oral-sex",
        "who-sti"
      ],
      "symptomTags": [
        "sore-throat",
        "rash",
        "asymptomatic"
      ],
      "readingMinutes": 5,
      "searchKeywords": "جنس فموي oral sex fellatio cunnilingus anilingus التهاب الحلق السيلان الكلاميديا الزهري الهربس HPV HIV التهاب الكبد A B الحاجز الفموي dental dam"
    }
  ],
  "categoryMeta": {
    "basics": {
      "label": "基础知识",
      "shortLabel": "基础知识",
      "colorVar": "var(--cat-basics)",
      "description": "性健康的简介、定义以及感染和疾病（STI / STD）之间的区别。"
    },
    "viral": {
      "label": "病毒感染",
      "shortLabel": "病毒",
      "colorVar": "var(--cat-viral)",
      "description": "HIV、甲型、乙型和丙型肝炎、mpox、HPV 和单纯疱疹。"
    },
    "bacterial": {
      "label": "细菌感染",
      "shortLabel": "细菌",
      "colorVar": "var(--cat-bacterial)",
      "description": "梅毒、衣原体、淋病、生殖器支原体、软下疳和LGV。"
    },
    "parasitic": {
      "label": "寄生虫和皮肤状况",
      "shortLabel": "寄生/皮肤",
      "colorVar": "var(--cat-parasitic)",
      "description": "滴虫、阴虱、疥疮、传染性软疣。"
    },
    "lookalikes": {
      "label": "类似于感染",
      "shortLabel": "相似者",
      "colorVar": "var(--cat-lookalikes)",
      "description": "细菌性阴道病、念珠菌病和尿路感染（不一定是性传播）。"
    }
  },
  "symptomChips": [
    {
      "id": "burning-urine",
      "label": "小便时有灼烧感"
    },
    {
      "id": "discharge",
      "label": "放电"
    },
    {
      "id": "ulcers-blisters",
      "label": "溃疡/水泡"
    },
    {
      "id": "rash",
      "label": "皮疹"
    },
    {
      "id": "pain",
      "label": "痛苦"
    },
    {
      "id": "asymptomatic",
      "label": "无症状"
    }
  ],
  "quickSummaries": {
    "hiv": {
      "symptoms": "可能多年没有任何症状；感染后几周，可能会出现类似流感的症状，如发烧、皮疹和腺体肿胀。",
      "testing": "验血；窗口期因检测类型而异：PCR（NAT）为10至33天，第四代快速检测为14天，第三代为28天，第二代为56天。",
      "treatmentLabel": "预防",
      "treatment": "PrEP是可能从中受益的人在可能接触之前服用的预防药物（并且存在长效注射剂），而PEP是在可能接触后72小时内开始的紧急预防治疗。区别在于时间：暴露前的 PrEP，暴露后的 PEP。"
    },
    "hav": {
      "symptoms": "疲劳、恶心、腹痛、发热、黄疸、尿色深；感染通常是暂时的，并且在大多数情况下会有所改善。",
      "testing": "验血：IgM 抗-HAV 意味着最近或当前感染，总抗-HAV 没有 IgM 意味着对过去的感染或疫苗接种具有免疫力。",
      "treatment": "无特效抗病毒治疗；支持性治疗（休息、液体和营养），避免使用影响肝脏的药物，如扑热息痛，并且仅对严重病例进行住院治疗。",
      "vaccine": "存在有效的疫苗，疫苗接种是与手部卫生和屏障一样最重要的保护手段之一。"
    },
    "hbv": {
      "symptoms": "很多人没有症状；当它们出现时，可能包括眼睛发黄、尿色深、疲劳、恶心和腹痛。",
      "testing": "通过 HBsAg、抗 HBc 和抗 HBs 等标志物进行血液检查，以确定感染和免疫状态。",
      "treatment": "急性感染无特效治疗方法；慢性感染可使用替诺福韦或恩替卡韦等口服药物治疗，埃及 NCCVH 中心免费提供治疗。",
      "vaccine": "一种安全有效的疫苗，也是主要的预防手段。"
    },
    "hcv": {
      "symptoms": "大多数人多年来都没有任何症状；当它们出现时：疲劳、恶心、腹痛以及皮肤和眼睛发黄。",
      "testing": "它从抗 HCV 抗体开始，如果呈阳性，则使用 HCV RNA 测试来显示是否存在活动性感染。",
      "treatment": "在许多情况下，现代口腔治疗可以治愈 95% 以上的病例。"
    },
    "mpox": {
      "symptoms": "从接触点开始出现皮疹，并变成水疱，伴有发烧和淋巴结肿胀。",
      "testing": "直接从水泡或皮疹中拭子进行实验室检测。",
      "treatment": "尚无证明有效的抗病毒药物；专科医生对症状进行支持性治疗，严重病例则在医院接受治疗。",
      "vaccine": "针对某些高危人群存在疫苗。"
    },
    "syphilis": {
      "symptoms": "起初通常是无痛性溃疡，然后手掌和脚底可能出现皮疹；潜伏期可能没有任何症状。",
      "testing": "血液测试，例如 RPR 或 VDRL 以及合适的验证测试。",
      "treatment": "青霉素为主治疗，根据阶段、妊娠和健康状况制定不同的计划；最好去看专科医生，因为可能对青霉素过敏，在这种情况下可以使用替代品。"
    },
    "hpv": {
      "symptoms": "大多数感染没有症状；可能会出现尖锐湿疣，某些高危类型可能会发展成癌症。",
      "testing": "没有针对所有类型的单一认可测试；根据年龄和指南进行宫颈筛查。",
      "treatment": "没有药物可以直接清除病毒；疣可以通过冷冻、烧灼或医生开的局部药物来治疗。",
      "vaccine": "加卫苗 (Gardasil) 等疫苗可预防重要类型，但不能治疗现有感染。"
    },
    "herpes": {
      "symptoms": "小而疼痛的水泡簇，会变成溃疡，并且可能会复发；许多人没有明显的症状。",
      "testing": "从活动性溃疡或水疱中采集的 PCR 拭子是确认诊断的最重要方法之一。",
      "treatment": "阿昔洛韦或伐昔洛韦等抗病毒药物可缩短发作时间和频率，但不能消除病毒。"
    },
    "chlamydia": {
      "symptoms": "很多人没有症状；它们可能包括分泌物、排尿时烧灼感和下腹疼痛，并且可能影响直肠或喉咙。",
      "testing": "来自暴露部位的 NAAT；仅进行尿检并不总是足够的。",
      "treatment": "医生选择抗生素，评估伴侣并避免性行为，直至治疗完成。"
    },
    "gonorrhea": {
      "symptoms": "小便时有分泌物和烧灼感，可能没有任何症状，尤其是喉咙。",
      "testing": "来自暴露部位的 NAAT；仅进行尿检并不总是足够的。",
      "treatment": "医生根据最新指南和耐药模式确定，还可能需要进行衣原体检测。"
    },
    "mgen": {
      "symptoms": "排尿时有分泌物、烧灼感或疼痛，盆腔疼痛；许多感染没有症状。",
      "testing": "存在医学原因时进行分子检测，不建议随机检测。",
      "treatment": "医生确定是因为可能存在耐药性；不建议自我治疗。"
    },
    "chancroid": {
      "symptoms": "疼痛的生殖器溃疡，有时伴有腹股沟淋巴结疼痛肿胀。",
      "testing": "医学评估和测试；仅凭溃疡的外观无法将其与梅毒和疱疹区分开来。",
      "treatment": "请去看专科医生。"
    },
    "lgv": {
      "symptoms": "暂时性小溃疡，或淋巴结疼痛性肿胀，或直肠炎症、疼痛或分泌物。",
      "testing": "医学评估和专家测试。",
      "treatment": "请去看专科医生。"
    },
    "trich": {
      "symptoms": "小便时有分泌物、瘙痒和烧灼感；大多数人没有任何症状。",
      "testing": "对样本或拭子（例如 NAAT）进行的实验室测试。",
      "treatment": "由医生开具的抗寄生虫药，并对伴侣进行评估。"
    },
    "other": {
      "symptoms": "它因情况而异：剧烈瘙痒、小肿块或皮肤生长。",
      "testing": "医疗评估。",
      "treatment": "根据病情同时进行专用准备或接触接触治疗。"
    },
    "lookalikes": {
      "symptoms": "小便时有分泌物、瘙痒、烧灼感或下腹疼痛。",
      "testing": "可能需要进行医疗评估和尿液检查。",
      "treatment": "医生根据病因（细菌或真菌）确定。"
    }
  },
  "windowPeriods": [
    {
      "id": "nat",
      "name": "PCR 检测（聚合酶链式反应）",
      "englishName": "PCR (NAT)",
      "rangeLabel": "10–33 天",
      "minDays": 10,
      "maxDays": 33,
      "description": "它直接查找血液中病毒的遗传物质，通常检测最近感染的速度最快。这是一种不同类型的测试，不属于世代分类的一部分。"
    }
  ],
  "generationWindows": [
    {
      "id": "rapid-4th",
      "name": "第四代快速测试",
      "englishName": "Rapid 4th generation",
      "daysLabel": "14 天"
    },
    {
      "id": "gen-3",
      "name": "第三代测试",
      "englishName": "3rd generation",
      "daysLabel": "28 天"
    },
    {
      "id": "gen-2",
      "name": "二代测试",
      "englishName": "2nd generation",
      "daysLabel": "56 天"
    }
  ],
  "testingMethods": [
    {
      "id": "blood",
      "title": "血液检查",
      "description": "通常用于检测艾滋病毒、梅毒和病毒性肝炎（乙型和丙型）。",
      "copyValue": "HIV / Syphilis (RPR, VDRL) / HBsAg / Anti-HCV"
    },
    {
      "id": "naat",
      "title": "NAAT 测试（核酸扩增）",
      "description": "从衣原体、淋病和其他感染的暴露部位（生殖器、喉咙或直肠）的尿液或拭子中获取。如果暴露是通过口腔或肛门进行的，仅进行尿检并不总是足够的。",
      "copyValue": "NAAT (Chlamydia / Gonorrhea)"
    },
    {
      "id": "swab",
      "title": "活动性溃疡",
      "description": "当存在活动性溃疡或水疱时，这是确认单纯疱疹 (HSV) 诊断的最重要方法之一；对于 MPOX 病例，也可能需要进行类似的测试。",
      "copyValue": "HSV PCR Swab"
    },
    {
      "id": "retest",
      "title": "窗口期",
      "description": "在该测试类型的窗口期结束后，一个人可能需要重新测试，因为早期的阴性结果并不总是排除感染。"
    }
  ],
  "sources": [
    {
      "id": "who-sti",
      "org": "WHO",
      "title": "世界卫生组织：性传播感染 (STI)",
      "url": "https://www.who.int/news-room/fact-sheets/detail/sexually-transmitted-infections-%28stis%29"
    },
    {
      "id": "who-syphilis",
      "org": "WHO",
      "title": "世界卫生组织：梅毒",
      "url": "https://www.who.int/news-room/fact-sheets/detail/syphilis"
    },
    {
      "id": "who-hcv",
      "org": "WHO",
      "title": "世界卫生组织：丙型肝炎",
      "url": "https://www.who.int/news-room/fact-sheets/detail/hepatitis-c"
    },
    {
      "id": "who-mpox",
      "org": "WHO",
      "title": "世界卫生组织：mpox",
      "url": "https://www.who.int/news-room/fact-sheets/detail/mpox"
    },
    {
      "id": "who-hbv-treatment",
      "org": "WHO",
      "title": "世界卫生组织：乙型肝炎 — 治疗",
      "url": "https://www.who.int/news-room/fact-sheets/detail/hepatitis-b"
    },
    {
      "id": "who-hbv-2024",
      "org": "WHO",
      "title": "世界卫生组织：2024 年慢性乙型肝炎指南",
      "url": "https://www.who.int/publications/i/item/9789240087645"
    },
    {
      "id": "who-hav",
      "org": "WHO",
      "title": "世界卫生组织：甲型肝炎",
      "url": "https://www.who.int/news-room/fact-sheets/detail/hepatitis-a"
    },
    {
      "id": "cdc-hiv-testing",
      "org": "CDC",
      "title": "CDC：HIV 检测和窗口期",
      "url": "https://www.cdc.gov/hiv/testing/index.html"
    },
    {
      "id": "cdc-pep",
      "org": "CDC",
      "title": "CDC：暴露后预防 (PEP)",
      "url": "https://www.cdc.gov/hiv/prevention/pep.html"
    },
    {
      "id": "cdc-pep-2025",
      "org": "CDC",
      "title": "CDC：更新了 2025 年 PEP 指南 (MMWR)",
      "url": "https://www.cdc.gov/mmwr/volumes/74/rr/rr7401a1.htm"
    },
    {
      "id": "cdc-chlamydia",
      "org": "CDC",
      "title": "CDC：衣原体",
      "url": "https://www.cdc.gov/chlamydia/about/index.html"
    },
    {
      "id": "cdc-gonorrhea",
      "org": "CDC",
      "title": "CDC：淋病",
      "url": "https://www.cdc.gov/gonorrhea/about/index.html"
    },
    {
      "id": "cdc-herpes",
      "org": "CDC",
      "title": "CDC：疱疹",
      "url": "https://www.cdc.gov/herpes/about/index.html"
    },
    {
      "id": "cdc-hpv",
      "org": "CDC",
      "title": "CDC：人乳头瘤病毒 (HPV)",
      "url": "https://www.cdc.gov/sti/about/about-genital-hpv-infection.html"
    },
    {
      "id": "cdc-hbv-symptoms",
      "org": "CDC",
      "title": "CDC：乙型肝炎症状",
      "url": "https://www.cdc.gov/hepatitis-b/signs-symptoms/index.html"
    },
    {
      "id": "cdc-hepatitis-sex",
      "org": "CDC",
      "title": "CDC：病毒性肝炎和性活动",
      "url": "https://www.cdc.gov/hepatitis/hcp/populations-settings/sexually-active.html"
    },
    {
      "id": "cdc-hav",
      "org": "CDC",
      "title": "CDC：甲型肝炎",
      "url": "https://www.cdc.gov/hepatitis-a/about/index.html"
    },
    {
      "id": "cdc-mpox",
      "org": "CDC",
      "title": "CDC：mpox",
      "url": "https://www.cdc.gov/monkeypox/about/index.html"
    },
    {
      "id": "cdc-trich",
      "org": "CDC",
      "title": "CDC：滴虫病",
      "url": "https://www.cdc.gov/trichomoniasis/about/index.html"
    },
    {
      "id": "cdc-mgen",
      "org": "CDC",
      "title": "CDC：生殖支原体",
      "url": "https://www.cdc.gov/mgen/about/index.html"
    }
  ],
  "tocGroups": [
    {
      "id": "basics",
      "title": "基本概念",
      "items": [
        {
          "id": "intro",
          "label": "简介",
          "route": "/guide/intro",
          "anchorId": "intro",
          "keywords": "介绍优点倡议 introduction merit initiative"
        },
        {
          "id": "sexual-health",
          "label": "什么是性健康？",
          "route": "/guide/sexual-health",
          "anchorId": "sexual-health",
          "keywords": "性健康世界卫生组织 sexual health WHO"
        },
        {
          "id": "sti-std",
          "label": "感染还是疾病？",
          "tag": "STI/STD",
          "route": "/guide/sti-std",
          "anchorId": "sti-std",
          "keywords": "感染性疾病 STI STD 区别 infection disease STI STD difference"
        }
      ]
    },
    {
      "id": "viral",
      "title": "病毒感染",
      "items": [
        {
          "id": "hiv",
          "label": "HIV",
          "tag": "HIV",
          "route": "/guide/hiv",
          "anchorId": "hiv",
          "keywords": "HIV AIDS CD4 PrEP PEP 窗口 U=U HIV AIDS CD4 PrEP PEP window U=U"
        },
        {
          "id": "hav",
          "label": "甲型肝炎",
          "tag": "HAV",
          "route": "/guide/hav",
          "anchorId": "hav",
          "keywords": "HAV肝粪口疫苗 HAV liver faecal-oral vaccine"
        },
        {
          "id": "hbv",
          "label": "乙型肝炎",
          "tag": "HBV",
          "route": "/guide/hbv",
          "anchorId": "hbv",
          "keywords": "HBV黄疸疫苗HBsAg HBV jaundice vaccine HBsAg"
        },
        {
          "id": "hcv",
          "label": "丙型肝炎",
          "tag": "HCV",
          "route": "/guide/hcv",
          "anchorId": "hcv",
          "keywords": "HCV 血液抗 HCV RNA HCV blood Anti-HCV RNA"
        },
        {
          "id": "mpox",
          "label": "Mpox",
          "tag": "Mpox",
          "route": "/guide/mpox",
          "anchorId": "mpox",
          "keywords": "痘痘水疱疹疫苗 Mpox blisters rash vaccine"
        },
        {
          "id": "hpv",
          "label": "HPV",
          "tag": "HPV",
          "route": "/guide/hpv",
          "anchorId": "hpv",
          "keywords": "HPV 疣 Gardasil 子宫颈 HPV warts Gardasil cervix"
        },
        {
          "id": "herpes",
          "label": "单纯疱疹",
          "tag": "HSV",
          "route": "/guide/herpes",
          "anchorId": "herpes",
          "keywords": "HSV 疱疹水疱溃疡 PCR HSV herpes blisters ulcers PCR"
        }
      ]
    },
    {
      "id": "bacterial",
      "title": "细菌感染",
      "items": [
        {
          "id": "syphilis",
          "label": "梅毒",
          "tag": "Syphilis",
          "route": "/guide/syphilis",
          "anchorId": "syphilis",
          "keywords": "梅毒无痛性溃疡RPR VDRL syphilis painless ulcer RPR VDRL"
        },
        {
          "id": "chlamydia",
          "label": "衣原体",
          "tag": "Chlamydia",
          "route": "/guide/chlamydia",
          "anchorId": "chlamydia",
          "keywords": "衣原体排出灼烧尿 NAAT chlamydia discharge burning urine NAAT"
        },
        {
          "id": "gonorrhea",
          "label": "淋病",
          "tag": "Gonorrhea",
          "route": "/guide/gonorrhea",
          "anchorId": "gonorrhea",
          "keywords": "淋病排出烧灼尿 NAAT gonorrhoea discharge burning urine NAAT"
        },
        {
          "id": "mgen",
          "label": "生殖器支原体",
          "tag": "Mgen",
          "route": "/guide/mgen",
          "anchorId": "mgen",
          "keywords": "支原体放电阻力 mycoplasma discharge resistance"
        },
        {
          "id": "chancroid",
          "label": "软下疳",
          "tag": "Chancroid",
          "route": "/guide/chancroid",
          "anchorId": "chancroid",
          "keywords": "软下疳疼痛性溃疡腺 chancroid painful ulcer glands"
        },
        {
          "id": "lgv",
          "label": "LGV",
          "tag": "LGV",
          "route": "/guide/lgv",
          "anchorId": "lgv",
          "keywords": "LGV 衣原体直肠腺体 LGV chlamydia rectum glands"
        }
      ]
    },
    {
      "id": "parasitic",
      "title": "寄生、皮肤和相似条件",
      "items": [
        {
          "id": "trich",
          "label": "滴虫病",
          "tag": "Trich",
          "route": "/guide/trich",
          "anchorId": "trich",
          "keywords": "滴虫寄生虫放电瘙痒 trichomonas parasite discharge itching"
        },
        {
          "id": "other",
          "label": "阴虱、疥疮和软疣",
          "route": "/guide/other",
          "anchorId": "other",
          "keywords": "阴虱疥疮软疣 pubic lice scabies molluscum"
        },
        {
          "id": "lookalikes",
          "label": "情况类似于感染",
          "tag": "BV/UTI",
          "route": "/guide/lookalikes",
          "anchorId": "lookalikes",
          "keywords": "BV 酵母尿路感染 BV yeast UTI urinary"
        }
      ]
    },
    {
      "id": "transmission",
      "title": "Oral Sex & STIs",
      "items": [
        {
          "id": "oral",
          "label": "Oral sex",
          "tag": "Oral",
          "route": "/guide/oral",
          "anchorId": "oral",
          "keywords": "oral sex mouth transmission throat infection"
        }
      ]
    },
    {
      "id": "help",
      "title": "测试、预防和帮助",
      "items": [
        {
          "id": "testing",
          "label": "测试和窗口期",
          "route": "/testing",
          "isPage": true,
          "keywords": "测试窗口NAT NAAT快速首页 test window NAT NAAT rapid home"
        },
        {
          "id": "prevention",
          "label": "预防和疫苗",
          "route": "/prevention",
          "isPage": true,
          "keywords": "预防避孕套疫苗 PrEP PEP U=U prevention condom vaccine PrEP PEP U=U"
        },
        {
          "id": "urgent",
          "label": "我什么时候应该寻求帮助？",
          "route": "/urgent",
          "isPage": true,
          "keywords": "紧急72小时突击睾丸疼痛 urgent 72 hours assault testicular pain"
        },
        {
          "id": "contact",
          "label": "联系我们",
          "route": "/contact",
          "isPage": true,
          "keywords": "Whatsapp 致电免费咨询 X whatsapp call free consultation X"
        },
        {
          "id": "privacy",
          "label": "隐私政策",
          "route": "/privacy",
          "isPage": true,
          "keywords": "隐私保密数据 privacy confidentiality data"
        },
        {
          "id": "sources",
          "label": "医学参考文献",
          "route": "/sources",
          "isPage": true,
          "keywords": "世界卫生组织 CDC 参考文献 WHO CDC references"
        }
      ]
    }
  ],
  "mobileChips": [
    {
      "id": "intro",
      "label": "简介"
    },
    {
      "id": "hiv",
      "label": "HIV"
    },
    {
      "id": "hav",
      "label": "肝 A"
    },
    {
      "id": "hbv",
      "label": "乙肝"
    },
    {
      "id": "hcv",
      "label": "丙肝"
    },
    {
      "id": "mpox",
      "label": "Mpox"
    },
    {
      "id": "syphilis",
      "label": "梅毒"
    },
    {
      "id": "hpv",
      "label": "HPV"
    },
    {
      "id": "herpes",
      "label": "疱疹"
    },
    {
      "id": "chlamydia",
      "label": "衣原体"
    },
    {
      "id": "gonorrhea",
      "label": "淋病"
    },
    {
      "id": "mgen",
      "label": "支原体"
    },
    {
      "id": "chancroid",
      "label": "软下疳"
    },
    {
      "id": "lgv",
      "label": "LGV"
    },
    {
      "id": "trich",
      "label": "特里奇"
    },
    {
      "id": "other",
      "label": "其他皮肤"
    },
    {
      "id": "lookalikes",
      "label": "相似者"
    }
  ]
}`);export{n as CONTENT_ZH_DATA};
