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
      "id": "conscription-exemption",
      "slug": "conscription-exemption",
      "category": "basics",
      "kicker": "埃及的权利与程序",
      "title": "HIV 感染者的义务兵役征召",
      "englishTag": "Conscription exemption — Egypt",
      "shortLabel": "征召与豁免",
      "icon": "scale",
      "summary": "埃及 HIV 感染者豁免义务兵役征召的程序，按照一张社区宣传海报逐步说明，并附有在检查和检测期间保护隐私的提示。程序可能会变化，因此请在开始前确认现行步骤。",
      "subsections": [
        {
          "title": "豁免程序，逐步说明",
          "bullets": [
            "转介至高级委员会并由医生检查；您可以向医生说明自己的情况，同时在出示检测结果时保护自己的隐私。",
            "采集血样进行病毒检测。",
            "在登记册上签名，您的文件会被盖上红色印章。",
            "在所有其他诊所接受检查。",
            "提交 Form 110 和高级内科委员会的卡片，以及身份证复印件两份（卡片正反面印在同一面）。",
            "领取一张说明您健康状况的蓝色表格。",
            "前往 Kobri El-Qobba Hospital 接受检测。",
            "在征召时领取绿色的“医学上不适合服役”卡；如卡上出现“无法谋生”的字样，请要求更改。",
            "购买一份医疗表格并填写。"
          ],
          "note": {
            "tone": "info",
            "text": "这些步骤来自 HIV 感染者根据自身经验分享的宣传海报；它们不构成法律建议，也不保证特定的结果。"
          }
        },
        {
          "title": "隐私提示",
          "bullets": [
            "不要在护士面前大声读出检测结果。",
            "如果您被提名为军官，则无需前往主管机构，因为高级委员会已经为您做过检查。",
            "在出示检测结果时，您可以要求与医生私下交谈，以保护自己的隐私。"
          ]
        },
        {
          "title": "开始之前",
          "paragraphs": [
            "征召和豁免程序可能会不时变化，各地的细节也可能有所不同。开始前请向征召主管机构或可信赖的组织确认现行步骤；如果您需要建议或指导，Merit 可以通过 WhatsApp 为您提供帮助。"
          ]
        }
      ],
      "symptomTags": [],
      "readingMinutes": 3,
      "searchKeywords": "义务兵役 征召 豁免 军队 埃及 HIV 感染者 高级委员会 Kobri El-Qobba 医学上不适合服役 Form 110 绿卡 conscription exemption military Egypt HIV تجنيد إعفاء متعايشين"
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
        },
        {
          "title": "残疾抚恤金与社会支持",
          "paragraphs": [
            "如果您的健康状况意味着没有适合您的工作，埃及社区分享的程序介绍了两种获得经济支持的途径。这是一般信息，不是法律建议。"
          ],
          "bullets": [
            "如果您有保险档案：前往保管被保险人档案的保险区，提交请求，要求提交给五人委员会，并附上发热医院出具的说明 HIV 感染情况的报告。",
            "如果您没有保险档案，或您作为已故父母的受益人领取抚恤金：您可以通过您居住地的社会单位，申请面向慢性病患者的 Takaful wa Karama 抚恤金，并提供有效国民身份证复印件、说明 HIV 感染情况的发热医院报告，以及该计划关于家庭社会情况的申请详情。家庭或个人必须低于贫困线，并且没有固定月收入、保险抚恤金或每月社会保障援助。"
          ],
          "note": {
            "tone": "note",
            "text": "程序和条件可能会发生变化，因此在申请前请向保险区或社会单位确认当前的步骤和文件。Merit 可以通过 WhatsApp 为您提供建议并指引正确方向。"
          }
        }
      ],
      "callout": {
        "tone": "urgent",
        "title": "过去 72 小时内可能接触过吗？",
        "text": "不要等待症状出现或检测结果，立即前往最近的、可以评估是否需要 PEP 的医疗机构，同时通过 WhatsApp 01155890128 联系我们，因为 Merit 免费提供 PEP，每一小时都很重要。"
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
        "aidsmap-hiv-testing",
        "aidsmap-pep",
        "aidsmap-prep",
        "aidsmap-uu",
        "cdc-pep-2025"
      ],
      "symptomTags": [
        "rash",
        "ulcers-blisters",
        "asymptomatic"
      ],
      "readingMinutes": 4,
      "searchKeywords": "HIV 人类免疫缺陷病毒 艾滋病免疫力 CD4 发烧 皮疹 腺体肿胀 盗汗 体重减轻 PrEP PEP 2-1-1 U=U 窗口 10 33 14 28 56 NAT PCR 快速家庭测试 HIV human immunodeficiency virus AIDS immunity CD4 fever rash swollen glands night sweats weight loss PrEP PEP 2-1-1 U=U window 10 33 14 28 56 NAT PCR rapid home test 残疾抚恤金 Takaful wa Karama 社会支持"
    },
    {
      "id": "living-with-hiv-uu",
      "slug": "living-with-hiv-uu",
      "category": "viral",
      "kicker": "与HIV共存",
      "title": "感染后与U=U",
      "englishTag": "Viral load / U=U",
      "shortLabel": "感染后与U=U",
      "icon": "ribbon",
      "summary": "病毒载量、U=U原则——测不到意味着不会性传播——以及HIV感染后的健康生活，集中在一处。",
      "subsections": [
        {
          "title": "病毒载量：血液中拷贝数意味着什么",
          "bullets": [
            "病毒载量是血液中HIV的量，以每毫升拷贝数（copies/ml）计。高时病毒活跃复制，削弱免疫并增加传播风险。低时治疗控制病毒；规律治疗后变为“测不到”，通常低于200拷贝/ml。测不到不意味着治愈：治疗必须继续。它是治疗成功的主要指标；CD4衡量免疫强度。"
          ]
        },
        {
          "title": "U=U：测不到 = 不传播",
          "bullets": [
            "U=U：病毒载量测不到且在治疗的HIV感染者不会通过性传播HIV。条件：持续抑制，通常至少6个月低于200拷贝/ml，每日治疗和定期监测。U=U仅涉及性传播，不涉及共用针具或怀孕哺乳，也不防其他性传播感染或怀孕。"
          ]
        },
        {
          "title": "感染后：好好生活",
          "bullets": [
            "规律治疗和随访下，大多数HIV感染者寿命长且健康。监测病毒载量和CD4、合适的疫苗——乙肝疫苗在发热医院对HIV感染者免费——心理和社会支持。持续发烧、体重下降、咳嗽或腹泻不改善、呼吸困难或严重感染时尽快就医。"
          ]
        }
      ],
      "symptomTags": [
        "asymptomatic"
      ],
      "readingMinutes": 4,
      "searchKeywords": "病毒载量 拷贝 测不到 不传播 u=u 感染后 viral load"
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
        "aidsmap-hpv"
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
      "summary": "一种常见病毒，有两种主要类型：HSV-1 主要与口腔疱疹有关，HSV-2 主要与生殖器疱疹有关，但两者都可以感染口腔或生殖器。病毒在神经中保持休眠状态，并可能重新激活。 有关生殖器疱疹的具体情况，请参阅单独的指南文章“生殖器疱疹”。",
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
        "aidsmap-herpes"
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
      "id": "genital-herpes",
      "slug": "genital-herpes",
      "category": "viral",
      "kicker": "病毒感染",
      "title": "生殖器疱疹",
      "englishTag": "Genital HSV-1 / HSV-2",
      "shortLabel": "生殖器疱疹",
      "icon": "circle-dot",
      "isInfection": true,
      "summary": "一种常见的生殖器、肛门及周围皮肤病毒感染，由单纯疱疹病毒 HSV-1 和 HSV-2 引起；两种类型都可以引起生殖器疱疹。病毒在神经中保持休眠状态，发作可能会不时复发，许多人没有明显的症状。有关疱疹的一般情况，尤其是口腔疱疹，请参阅单独的指南文章“单纯疱疹”。",
      "subsections": [
        {
          "title": "可能的症状",
          "bullets": [
            "生殖器、肛门、臀部或大腿上部出现小而疼痛的水泡簇，水泡变成浅溃疡，然后愈合。",
            "水泡出现前，该区域出现瘙痒、刺痛、烧灼感或疼痛；这些警告症状通常在发作前出现。",
            "如果疮口靠近尿道口，排尿时会疼痛或有烧灼感，有时还会出现异常分泌物。",
            "第一次发作时症状可能更严重：发烧、头痛、全身疼痛以及腹股沟淋巴结肿大疼痛。",
            "复发通常比第一次发作更短、更轻微，并可能随着时间的推移而减轻。"
          ],
          "note": {
            "tone": "info",
            "text": "许多人从未出现明显症状，或症状太轻微而未被察觉，即使没有明显的疮口，病毒也可以传播，尽管发作期间传播的风险较高。"
          }
        },
        {
          "title": "诊断和预防",
          "paragraphs": [
            "直接从活动性水泡或疮口采集的 PCR 拭子是确认生殖器疱疹并确定其类型最重要的方法之一，因此应在发作期间尽早就诊评估。血液检测通常不作为常规检查，性传播感染的常规检查可能不包括疱疹，除非您提及症状。",
            "在出现警告症状和疮口期间，避免阴道、肛门和口腔性行为，直到完全愈合。安全套可以降低传播风险，但不能消除风险，因为它们不能覆盖所有可能携带病毒的皮肤。"
          ]
        },
        {
          "title": "感染",
          "paragraphs": [
            "生殖器疱疹通过接触携带病毒的皮肤或黏膜传播，通过阴道、肛门或口腔性行为传播；伴侣的口腔疱疹可以通过口腔性行为传播到生殖器，反之亦然。病毒可以在没有明显疮口的情况下从皮肤排出，并在双方都不知情的情况下传播，但发作期间或发作前感到刺痛和烧灼时，传播风险要高得多。"
          ],
          "bullets": [
            "许多人从未出现症状；有些人在感染后几天内首次发作，另一些人则在多年后才出现第一次明显发作，因此通常无法确定感染的时间和来源，发作也不一定意味着近期感染或伴侣不忠。",
            "病毒终生在神经中保持休眠状态，并可能不时重新激活；HSV-2 引起的生殖器疱疹通常比 HSV-1 引起的生殖器疱疹复发更频繁。",
            "免疫力低下时病情可能更严重，出现广泛、愈合缓慢或扩散的疮口。病毒可以在分娩时传给新生儿，尤其是在临近分娩时首次感染或有活动性疮口的情况下，这可能对婴儿造成危险。",
            "出现第一批疼痛的水泡或疮口时应尽快就诊评估，以便在疮口活动时采集拭子；如果您怀孕或免疫力低下，请告诉医生。"
          ]
        },
        {
          "title": "治疗",
          "paragraphs": [
            "没有治疗方法可以永久消除病毒，但阿昔洛韦或伐昔洛韦等抗病毒药物有助于控制发作。可以在每次发作开始时服用，以缩短发作时间并减轻严重程度；当发作频繁或严重时，或为了降低将病毒传给伴侣的可能性，也可以每天服用作为抑制治疗。"
          ],
          "bullets": [
            "按照医生的计划，在首次出现刺痛、烧灼感或水泡时开始治疗；开始得越早，效果越好。如果是第一次发作或严重发作，或免疫力低下或怀孕，不要等待。",
            "止痛药、宽松的衣物、温和的卫生护理和充足的饮水都有帮助，排尿时用水冲淋该区域可以减轻疮口疼痛。不要弄破水泡，触摸该区域后洗手，不要触摸眼睛。",
            "在出现警告症状和疮口期间，避免口腔、阴道和肛门性行为，直到完全愈合；安全套可以降低风险，但不能消除风险。",
            "告诉您的伴侣，以便他们知道要注意什么，并在出现症状时就诊评估；没有症状的伴侣通常不需要常规预防性治疗，如果伴侣未感染或对传播的焦虑很高，可以讨论每日抑制治疗。"
          ]
        },
        {
          "title": "感染之后",
          "paragraphs": [
            "生殖器疱疹非常常见且可以控制，它不会降低您的价值，也不意味着您的性生活就此结束。在性行为前告诉伴侣可以建立信任，让你们共同决定预防和治疗方案。"
          ],
          "bullets": [
            "发作往往会随着时间的推移变得不那么频繁或更轻微。有些人会注意到疾病、疲劳、压力、摩擦或月经等诱因；留意这些诱因有助于做好计划，这不是自责的理由。",
            "如果发作频繁、严重，或影响您的情绪或性生活，请与医生讨论每日抑制治疗，并不时复查。",
            "告诉您的孕期护理提供者您有生殖器疱疹病史，即使是很久以前的事；如果在怀孕期间首次发作，或在临近分娩时出现症状，请立即联系他们，以便在需要时规划治疗和分娩。",
            "如果您无法排尿，或出现眼痛或眼睛发红、对光敏感或视力变化、严重头痛、颈部僵硬或意识混乱、疮口扩散或不愈合，或新生儿出现任何水泡或发烧，请立即就医。"
          ]
        }
      ],
      "testNameCopy": [
        {
          "label": "活动性生殖器疮口的疱疹拭子",
          "value": "HSV PCR Swab"
        }
      ],
      "sourceIds": [
        "aidsmap-herpes"
      ],
      "symptomTags": [
        "ulcers-blisters",
        "burning-urine",
        "pain",
        "asymptomatic"
      ],
      "readingMinutes": 5,
      "searchKeywords": "生殖器疱疹 HSV-2 HSV-1 生殖器溃疡 水泡 疼痛 瘙痒 烧灼感 刺痛 复发 PCR 阿昔洛韦 伐昔洛韦 伴侣 怀孕 新生儿 genital herpes HSV-2 HSV-1 genital ulcers blisters pain itching burning tingling recurrent outbreak PCR acyclovir valacyclovir partner pregnancy newborn"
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
        "aidsmap-chlamydia"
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
        "aidsmap-gonorrhoea"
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
        "aidsmap-chlamydia"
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
      "kicker": "传播途径",
      "title": "口交与性传播感染",
      "englishTag": "Oral Sex & STIs",
      "shortLabel": "口交",
      "icon": "circle-dot",
      "summary": "风险取决于接触类型、感染部位、口腔或生殖器是否有溃疡或伤口，以及所使用的防护措施。",
      "paragraphs": [
        "口交是指用口腔或舌头刺激他人的生殖器或肛门。",
        "多种性传播感染可通过这种方式传播，从口腔传至生殖器，或反之，即使双方都没有明显症状。",
        "口交并非没有风险，没有症状并不意味着没有感染。"
      ],
      "subsections": [
        {
          "title": "可传播的感染",
          "bullets": [
            "淋病：与感染者口交可感染咽喉。可能引起咽喉痛，但大多数咽喉感染可能没有症状。",
            "梅毒：通过接触口腔或生殖器上的梅毒溃疡传播。口腔、嘴唇或生殖器上可能出现无痛性溃疡。",
            "疱疹（HSV-1 / HSV-2）：通过直接接触受感染的皮肤或黏膜传播，即使没有可见溃疡。口腔疱疹可传至生殖器，反之亦然。",
            "HPV（人乳头瘤病毒）：通过皮肤或黏膜的直接接触传播。某些类型会引起疣；某些高危类型与口腔和咽喉癌（包括扁桃体癌）有关。",
            "衣原体：口交后可感染咽喉。常无明显症状，并可能从咽喉传至生殖器。",
            "HIV：通过口交传播的可能性与肛交或阴道性交相比非常低，并不是常见传播途径。可能性低并不意味着不可能。"
          ]
        },
        {
          "title": "与口-肛接触有关的其他感染",
          "paragraphs": [
            "口-肛接触（anilingus）也可传播："
          ],
          "table": {
            "headers": [
              "感染",
              "传播方式"
            ],
            "rows": [
              [
                "甲型肝炎",
                "粪便污染"
              ],
              [
                "乙型肝炎",
                "体液和性接触"
              ],
              [
                "志贺菌",
                "粪便污染"
              ],
              [
                "沙门菌",
                "粪便污染"
              ],
              [
                "贾第鞭毛虫（寄生虫）",
                "粪便污染"
              ],
              [
                "大肠杆菌",
                "某些菌株，通过粪便污染"
              ]
            ]
          }
        },
        {
          "title": "风险是否因行为方式而异？",
          "paragraphs": [
            "并非每种感染在每种行为中都同样容易发生。"
          ],
          "table": {
            "headers": [
              "行为",
              "可能的感染"
            ],
            "rows": [
              [
                "口对阴茎（fellatio）",
                "淋病、衣原体、梅毒、疱疹、HPV"
              ],
              [
                "口对阴道（cunnilingus）",
                "疱疹、梅毒、HPV、淋病"
              ],
              [
                "口对肛门（anilingus）",
                "甲型和乙型肝炎、寄生虫、肠道细菌"
              ]
            ]
          }
        },
        {
          "title": "需要注意的症状",
          "paragraphs": [
            "暴露后可能出现一些症状，包括："
          ],
          "bullets": [
            "持续或反复的咽喉痛。",
            "口腔内或嘴唇周围的溃疡或水疱。",
            "口腔内异常的斑块或变化。",
            "颈部淋巴结肿大。",
            "生殖器异常分泌物。",
            "生殖器溃疡或疣。",
            "无法解释的皮疹。"
          ],
          "note": {
            "tone": "note",
            "title": "注意",
            "text": "没有症状并不能排除感染，仅凭症状也不能诊断任何感染。"
          }
        },
        {
          "title": "如何降低风险",
          "bullets": [
            "安全套：在对阴茎进行口交时使用安全套，可降低许多感染传播的可能性。",
            "口交膜（dental dam）：一种薄的乳胶或硅胶膜，在口-阴道或口-肛接触时使用，以减少直接接触。",
            "疫苗：按照医学建议接种乙型肝炎和 HPV 疫苗。",
            "检测：进行与暴露类型相匹配的检测；如怀疑淋病或衣原体，包括咽拭子检测。",
            "当口腔或生殖器有溃疡、水疱或出血时，最好避免口交，直到医生检查为止。"
          ]
        },
        {
          "title": "暴露后应做哪些检测？",
          "table": {
            "headers": [
              "感染",
              "检测"
            ],
            "rows": [
              [
                "淋病",
                "咽拭子（NAAT）"
              ],
              [
                "衣原体",
                "咽拭子（NAAT）"
              ],
              [
                "梅毒",
                "血液检测（RPR/VDRL，并进行确认检测）"
              ],
              [
                "疱疹",
                "活动性溃疡的 PCR 拭子检测"
              ],
              [
                "HPV",
                "临床评估；没有获批的常规口腔筛查"
              ],
              [
                "HIV",
                "第四代抗原/抗体检测，时间需根据暴露情况确定"
              ],
              [
                "乙型肝炎",
                "根据需要检测 HBsAg、抗-HBs 和抗-HBc"
              ],
              [
                "甲型肝炎",
                "如怀疑感染则进行检测"
              ]
            ]
          },
          "note": {
            "tone": "info",
            "title": "重要",
            "text": "告诉医生暴露的类型：仅做尿液检测或生殖器拭子并不能排除咽喉感染。"
          }
        },
        {
          "title": "常见误解",
          "table": {
            "headers": [
              "看法",
              "事实"
            ],
            "rows": [
              [
                "口交不会传播感染",
                "错误：它可以传播多种感染"
              ],
              [
                "没有症状就意味着没有感染",
                "错误"
              ],
              [
                "事后漱口可以预防感染",
                "没有证据表明可以"
              ],
              [
                "HIV 很容易通过口交传播",
                "错误：可能性非常低"
              ],
              [
                "安全套能 100% 防护一切",
                "错误：某些感染通过未被覆盖的皮肤传播"
              ],
              [
                "咽喉不会得淋病",
                "错误"
              ]
            ]
          }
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
      "searchKeywords": "口交 oral sex fellatio cunnilingus anilingus 咽喉痛 口交膜 dental dam 性传播感染 HPV HIV 淋病 衣原体 梅毒 疱疹"
    },
    {
      "id": "anal-fissure-hemorrhoids",
      "slug": "anal-fissure-hemorrhoids",
      "category": "lookalikes",
      "kicker": "不是性传播感染",
      "title": "肛裂和痔疮",
      "englishTag": "Anal fissure / Haemorrhoids",
      "shortLabel": "肛裂与痔疮",
      "icon": "stethoscope",
      "summary": "肛裂是肛门内衬的小撕裂，痔疮是肛门周围或内部肿胀的静脉。两者都很常见，不是性传播感染，但可能与性传播感染混淆；医生检查才能区分。",
      "subsections": [
        {
          "title": "外观和感觉",
          "bullets": [
            "肛裂：小切口，纸上有鲜红色血，排便时和排便后剧痛或灼痛。痔疮：肿胀或柔软肿块，有时无痛出血，或形成血栓时很痛。痔疮有时看起来像HPV，可能与生殖器疣混淆；医生检查才能区分。仅凭外观不足以诊断。"
          ]
        },
        {
          "title": "原因和风险",
          "bullets": [
            "肛裂通常来自硬大便、便秘和用力、反复腹泻或摩擦；润滑不足的肛交可能造成损伤。便秘、用力、久坐厕所、怀孕和超重会加重痔疮。肛裂可增加感染HIV的风险：破损皮肤和血液使病毒更容易进入，尤其在无套肛交时。愈合前推迟肛交。"
          ]
        },
        {
          "title": "治疗和护理",
          "bullets": [
            "不用力排出软便：纤维、水、运动。温水坐浴和用水轻柔清洁有帮助。不要长期自行使用药膏、栓剂或泻药；医生选择治疗，有些情况需要小手术。我们建议看皮肤性病科医生以确认诊断并排除疣、疱疹、梅毒或其他感染。"
          ]
        },
        {
          "title": "之后，以及何时尽快就医",
          "bullets": [
            "小肛裂通常几周内愈合；便秘复发时痔疮可能复发。大量或持续出血、剧痛、发烧伴肿胀（可能脓肿）、肿块无法回纳、黑便、体重下降，或肛裂数周未改善时尽快就医。可能暴露HIV：立即询问PEP，时限72小时。"
          ]
        },
        {
          "title": "看我们的医生",
          "bullets": [
            "我们建议看皮肤性病科；我们的皮肤科诊所周日开诊——请找阿里医生。地址：Faisal, El Eshreen Street, Borg El Nour, first upper floor, next to Al Taym jewellery, opposite El Wakeel pharmacy；详情和地图在检测地点页面（/testing）。倾听、提问、简单外部检查、必要时化验，保密且不评判。每天提供HIV和梅毒检测。"
          ]
        }
      ],
      "symptomTags": [
        "pain"
      ],
      "readingMinutes": 4,
      "searchKeywords": "肛裂 痔疮 直肠出血 排便疼痛 疣 HPV 皮肤科 anal fissure hemorrhoids"
    },
    {
      "id": "hormones-transgender",
      "slug": "hormones-transgender",
      "category": "basics",
      "kicker": "跨性别健康",
      "title": "激素与跨性别健康",
      "englishTag": "Hormones / Transgender health",
      "shortLabel": "激素",
      "icon": "heart-pulse",
      "summary": "激素是个人医疗决定。这里我们不会告诉你该用什么——只讲注意事项。最重要的是：没有专科医生，不要服用任何激素。",
      "subsections": [
        {
          "title": "需要注意：",
          "bullets": [
            "1) 监测与检查：医生随访和定期检查（肝功能、血脂、血糖、血压、血红蛋白），因为影响和风险因人而异。",
            "2) 风险：某些激素可能增加血栓风险或使血液变稠，或影响血压、血脂和情绪，尤其在吸烟或有病史时。",
            "3) 相互作用：可能与包括 HIV、PrEP 和 PEP 在内的其他药物相互作用；把所有药物都告诉医生。",
            "4) 生育能力：可能持久下降；开始前先讨论。",
            "5) 注射与来源：切勿共用器具；来源不明很危险。如实告诉医生，不会被评判。",
            "6) 心理健康：支持、接纳和免受暴力是健康的一部分； 感到痛苦时寻求专业帮助。"
          ]
        },
        {
          "title": "重要建议",
          "bullets": [
            "没有专科医生不要服用激素，也不要自行增加剂量。出现单腿疼痛/肿胀、胸痛、呼吸困难、突发严重头痛、黄疸或情绪严重变化时立即就医。激素不能预防 HIV 或性传播感染。"
          ]
        },
        {
          "title": "更多信息",
          "bullets": [
            "我们推荐 Transat（ترانسات）页面：由中东和北非跨性别者创办、为跨性别者服务的阿拉伯语平台。在 Facebook 或 Instagram 搜索“Transat ترانسات”，或通过 WhatsApp 保密联系 Merit。"
          ]
        }
      ],
      "symptomTags": [
        "asymptomatic"
      ],
      "readingMinutes": 5,
      "searchKeywords": "激素 跨性别 雌激素 睾酮 激素治疗 transgender hormones"
    },
    {
      "id": "vaginal-health",
      "slug": "vaginal-health",
      "category": "basics",
      "kicker": "阴道健康",
      "title": "有阴道的人：阴道性健康",
      "englishTag": "Vaginal health",
      "shortLabel": "阴道",
      "icon": "heart-pulse",
      "summary": "阴道会自我清洁，分泌物是其健康的一部分。适用于所有有阴道的人，无论身份如何。",
      "subsections": [
        {
          "title": "外观和感觉",
          "bullets": [
            "外阴是外部；阴道是柔韧的内部通道。形状和颜色差异很大，这是正常的。",
            "通常没有持续瘙痒、灼痛或疼痛。水基/硅基润滑剂可减少摩擦。",
            "正常分泌物：透明、白色或乳白色，气味轻微，随周期变化。仅凭外观不能诊断——检测才能确认。"
          ]
        },
        {
          "title": "分泌物正常与否",
          "bullets": [
            "正常：无瘙痒或强气味的透明/白色分泌物。",
            "需检查：鱼腥味、灰色分泌物、严重瘙痒伴白色凝乳状分泌物、黄/绿色分泌物或非经期出血。",
            "细菌性阴道病：菌群失衡、鱼腥味。念珠菌：瘙痒、浓稠白色分泌物。症状相似；不要未经诊断反复用药。"
          ]
        },
        {
          "title": "无需内部冲洗的护理",
          "bullets": [
            "不要将冲洗液、肥皂或香味产品放入阴道；会破坏有益细菌。",
            "用温水轻柔清洗外阴，擦干，穿棉质内裤。",
            "切勿将大蒜、醋或草药放入阴道。"
          ]
        },
        {
          "title": "月经、避孕与性传播感染",
          "bullets": [
            "定期更换卫生巾/棉条/月经杯，洗手。",
            "只有安全套也能预防性传播感染；其他方法只避孕。与医生一起选择。",
            "阴道性交可能传播 HIV、衣原体、淋病、梅毒、HPV、疱疹、滴虫，常无症状。安全套、润滑剂、定期检测。无套性交后 PEP 须在72小时内开始。"
          ]
        },
        {
          "title": "何时就医——在 Merit",
          "bullets": [
            "严重盆腔痛、发热、性交后出血、疼痛性溃疡、持续灼痛或孕期症状：尽快就医。",
            "Merit 每天提供 HIV 和梅毒检测，周日皮肤/性病门诊，在 Faisal 的 El Eshreen 街找 Dr Ali。详情见检测页。",
            "尊重、保密、不评判的护理。"
          ]
        }
      ],
      "symptomTags": [
        "discharge",
        "pain"
      ],
      "readingMinutes": 6,
      "searchKeywords": "阴道 阴道健康 分泌物 瘙痒 细菌性阴道病 念珠菌 冲洗 月经 避孕"
    },
    {
      "id": "positive-sexual-health",
      "label": "积极健康",
      "slug": "positive-sexual-health"
    },
    {
      "id": "positive-sexual-health",
      "slug": "positive-sexual-health",
      "category": "basics",
      "kicker": "积极性健康",
      "title": "积极性健康",
      "englishTag": "Positive sexual health",
      "shortLabel": "积极健康",
      "icon": "heart-pulse",
      "summary": "性健康是同意、愉悦、沟通、安全和接纳身体，没有强迫和污名。",
      "subsections": [
        {
          "title": "同意",
          "bullets": [
            "每一步都自由、明确、热情地同意；沉默不是同意。",
            "即使在关系或婚姻中，也可随时拒绝或停止。"
          ]
        },
        {
          "title": "愉悦",
          "bullets": [
            "愉悦属于所有人；高潮可有可无，不是失败。",
            "疼痛不正常：停止、使用润滑剂，重复时求助。"
          ]
        },
        {
          "title": "沟通",
          "bullets": [
            "事先谈界限、安全套、检测和避孕。",
            "控制、嫉妒和压力是危险信号。"
          ]
        },
        {
          "title": "身体与安全",
          "bullets": [
            "所有身体都值得尊重、愉悦和照护。",
            "安全套、检测和疫苗是安全工具。"
          ]
        }
      ],
      "symptomTags": [
        "asymptomatic"
      ],
      "readingMinutes": 5,
      "searchKeywords": "positive sexual health consent pleasure"
    },
    {
      "id": "female-genital-mutilation",
      "slug": "female-genital-mutilation",
      "category": "basics",
      "kicker": "身体与权利",
      "title": "女性生殖器切割",
      "englishTag": "FGM",
      "shortLabel": "FGM",
      "icon": "scale",
      "summary": "无医疗理由切割女孩生殖器有害，在埃及是犯罪，且没有健康益处。",
      "subsections": [
        {
          "title": "是什么",
          "bullets": [
            "部分或全部切除阴蒂和/或阴唇，或其他伤害，无医疗需要；世卫组织四型均有害。",
            "即使医生麻醉也不安全或合法：伤害就是切割本身。"
          ]
        },
        {
          "title": "危害",
          "bullets": [
            "疼痛、出血、感染、排尿问题，有时死亡；长期慢性疼痛、感染、月经、性与分娩问题。",
            "可能创伤、焦虑和抑郁；没有安全的“小”切割。"
          ]
        },
        {
          "title": "神话与法律",
          "bullets": [
            "它不保护贞洁或清洁，也不是婚姻或宗教条件。",
            "在埃及即使父母要求或医生实施也是犯罪；及早保护有风险的女孩。"
          ]
        },
        {
          "title": "支持",
          "bullets": [
            "被切割者无过错，应得到尊重的医疗和心理护理。",
            "疼痛、感染或性困难时找尊重人的医生或通过 WhatsApp 联系 Merit。"
          ]
        }
      ],
      "symptomTags": [
        "asymptomatic"
      ],
      "readingMinutes": 5,
      "searchKeywords": "ختان ختان البنات FGM female genital mutilation"
    },
    {
      "id": "menstrual-cycle-mood",
      "slug": "menstrual-cycle-mood",
      "category": "basics",
      "kicker": "身体与健康",
      "title": "月经周期与情绪",
      "englishTag": "Period and mood",
      "shortLabel": "月经与情绪",
      "icon": "activity",
      "summary": "周期激素可影响情绪、精力、欲望和疼痛；理解有助于区分正常与需就医。",
      "subsections": [
        {
          "title": "周期",
          "bullets": [
            "通常21–35天，出血2–7天；个体差异正常。",
            "欲望随激素、疲倦和压力变化；无人因怕惹怒伴侣而欠性行为。"
          ]
        },
        {
          "title": "PMS与PMDD",
          "bullets": [
            "经前综合征导致易怒、悲伤、腹胀和疲倦。",
            "经前烦躁障碍更严重，应诊断治疗，而非嘲笑。"
          ]
        },
        {
          "title": "警示",
          "bullets": [
            "疼痛影响生活、出血过多、超过一周、发热或经间出血：就医。",
            "剧痛可能是子宫内膜异位症、肌瘤或感染；大量出血可致贫血。"
          ]
        },
        {
          "title": "尊重",
          "bullets": [
            "“你来月经了吗？”不应抹去合理愤怒；感受值得倾听。",
            "月经不羞耻也不污秽；尊重交谈更易获得护理。"
          ]
        }
      ],
      "symptomTags": [
        "asymptomatic"
      ],
      "readingMinutes": 5,
      "searchKeywords": "دورة شهرية بيريود مزاج PMS PMDD period mood"
    },
    {
      "id": "beauty-standards",
      "slug": "beauty-standards",
      "category": "basics",
      "kicker": "身体与形象",
      "title": "美的标准",
      "englishTag": "Beauty standards",
      "shortLabel": "美的标准",
      "icon": "info",
      "summary": "标准随时间和地点变化，化妆品行业从我们觉得不够好中获利。",
      "subsections": [
        {
          "title": "一个市场",
          "bullets": [
            "“美”的体重、肤色、头发和面容会变化：是时尚和市场，不是自然。",
            "广告和滤镜不是真实面孔或医疗建议。"
          ]
        },
        {
          "title": "皮肤、头发、体重",
          "bullets": [
            "肤色不衡量价值或清洁；美白霜可能危险。",
            "体毛自然；体重也受遗传、激素、睡眠和压力影响。"
          ]
        },
        {
          "title": "身体形象",
          "bullets": [
            "沉迷镜子、食物或自我厌恶应得到心理支持。",
            "进食障碍、自我催吐或晕厥：尽早医疗帮助，无需羞耻。"
          ]
        },
        {
          "title": "接纳",
          "bullets": [
            "价值以及尊重、愉悦和护理权利不取决于一种外貌。",
            "自由愉快地选择化妆、头发、衣服和运动，而非因害怕被拒绝。"
          ]
        }
      ],
      "symptomTags": [
        "asymptomatic"
      ],
      "readingMinutes": 5,
      "searchKeywords": "معايير الجمال صورة الجسم beauty standards body image"
    },
    {
      "id": "contraception-choices",
      "slug": "contraception-choices",
      "category": "basics",
      "kicker": "The Sex Talk بالعربي",
      "title": "避孕：如何选择",
      "englishTag": "contraception-choices",
      "shortLabel": "避孕",
      "icon": "info",
      "summary": "本文来自 The Sex Talk بالعربي。没有一种方法适合所有人；健康、日常习惯和计划都很重要，不应有压力。",
      "subsections": [
        {
          "title": "Long-acting methods",
          "bullets": [
            "本文来自 The Sex Talk بالعربي。没有一种方法适合所有人；健康、日常习惯和计划都很重要，不应有压力。"
          ]
        },
        {
          "title": "Daily and monthly methods",
          "bullets": [
            "本文来自 The Sex Talk بالعربي。没有一种方法适合所有人；健康、日常习惯和计划都很重要，不应有压力。"
          ]
        }
      ],
      "symptomTags": [
        "asymptomatic"
      ],
      "readingMinutes": 5,
      "searchKeywords": "contraception-choices The Sex Talk contraception gynecologist child marriage منع حمل لولب نسا زواج أطفال"
    },
    {
      "id": "gynecologist-visit",
      "slug": "gynecologist-visit",
      "category": "basics",
      "kicker": "The Sex Talk بالعربي",
      "title": "不害怕地看妇科医生",
      "englishTag": "gynecologist-visit",
      "shortLabel": "妇科就诊",
      "icon": "info",
      "summary": "本文来自 The Sex Talk بالعربي。这是医疗保健，不是道德考试：你有权获得隐私、解释，并在检查前表示同意。",
      "subsections": [
        {
          "title": "Before the visit",
          "bullets": [
            "本文来自 The Sex Talk بالعربي。这是医疗保健，不是道德考试：你有权获得隐私、解释，并在检查前表示同意。"
          ]
        },
        {
          "title": "During the exam",
          "bullets": [
            "本文来自 The Sex Talk بالعربي。这是医疗保健，不是道德考试：你有权获得隐私、解释，并在检查前表示同意。"
          ]
        }
      ],
      "symptomTags": [
        "asymptomatic"
      ],
      "readingMinutes": 5,
      "searchKeywords": "gynecologist-visit The Sex Talk contraception gynecologist child marriage منع حمل لولب نسا زواج أطفال"
    },
    {
      "id": "child-marriage",
      "slug": "child-marriage",
      "category": "basics",
      "kicker": "The Sex Talk بالعربي",
      "title": "童婚为何有害",
      "englishTag": "child-marriage",
      "shortLabel": "童婚",
      "icon": "info",
      "summary": "本文来自 The Sex Talk بالعربي。这不是保护：教育和童年被中断，暴力和早孕风险增加，儿童无法自由同意。",
      "subsections": [
        {
          "title": "Health and mental-health risks",
          "bullets": [
            "本文来自 The Sex Talk بالعربي。这不是保护：教育和童年被中断，暴力和早孕风险增加，儿童无法自由同意。"
          ]
        },
        {
          "title": "Consent and rights",
          "bullets": [
            "本文来自 The Sex Talk بالعربي。这不是保护：教育和童年被中断，暴力和早孕风险增加，儿童无法自由同意。"
          ]
        }
      ],
      "symptomTags": [
        "asymptomatic"
      ],
      "readingMinutes": 5,
      "searchKeywords": "child-marriage The Sex Talk contraception gynecologist child marriage منع حمل لولب نسا زواج أطفال"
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
      "id": "cdc-oral-sex",
      "org": "CDC",
      "title": "CDC：性传播感染风险与口交",
      "url": "https://www.cdc.gov/sti/about/about-sti-risk-and-oral-sex.html"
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
      "url": "https://www.who.int/news/item/29-03-2024-who-publishes-updated-guidelines-on-hepatitis-b"
    },
    {
      "id": "who-hav",
      "org": "WHO",
      "title": "世界卫生组织：甲型肝炎",
      "url": "https://www.who.int/news-room/fact-sheets/detail/hepatitis-a"
    },
    {
      "id": "aidsmap-hiv-testing",
      "org": "aidsmap",
      "title": "aidsmap：HIV 检测与窗口期",
      "url": "https://aidsmap.com/about-hiv/testing-health-monitoring/what-is-the-window-period-for-hiv-testing/"
    },
    {
      "id": "aidsmap-pep",
      "org": "aidsmap",
      "title": "aidsmap：暴露后预防 (PEP)",
      "url": "https://aidsmap.com/about-hiv/transmission-prevention/post-exposure-prophylaxis-pep/"
    },
    {
      "id": "aidsmap-prep",
      "org": "aidsmap",
      "title": "aidsmap：暴露前预防 (PrEP)",
      "url": "https://aidsmap.com/about-hiv/prep/pre-exposure-prophylaxis-prep/"
    },
    {
      "id": "aidsmap-uu",
      "org": "aidsmap",
      "title": "aidsmap：检测不到 = 不传播 (U=U)",
      "url": "https://aidsmap.com/about-hiv/transmission-prevention/basics-undetectable-untransmittable-u-u/"
    },
    {
      "id": "cdc-pep-2025",
      "org": "CDC",
      "title": "CDC：更新了 2025 年 PEP 指南 (MMWR)",
      "url": "https://www.cdc.gov/mmwr/volumes/74/rr/rr7401a1.htm"
    },
    {
      "id": "aidsmap-chlamydia",
      "org": "aidsmap",
      "title": "aidsmap：衣原体感染",
      "url": "https://aidsmap.com/about-hiv/sexual-health/chlamydia/"
    },
    {
      "id": "aidsmap-gonorrhoea",
      "org": "aidsmap",
      "title": "aidsmap：淋病",
      "url": "https://aidsmap.com/about-hiv/sexual-health/gonorrhoea/"
    },
    {
      "id": "aidsmap-herpes",
      "org": "aidsmap",
      "title": "aidsmap：疱疹",
      "url": "https://aidsmap.com/about-hiv/sexual-health/herpes/"
    },
    {
      "id": "aidsmap-hpv",
      "org": "aidsmap",
      "title": "aidsmap：人乳头瘤病毒 (HPV) 与生殖器疣",
      "url": "https://aidsmap.com/about-hiv/sexual-health/human-papillomavirus-hpv-and-genital-warts/"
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
    },
    {
      "id": "who-abortion",
      "org": "WHO",
      "title": "WHO: Abortion",
      "url": "https://www.who.int/news-room/fact-sheets/detail/abortion"
    },
    {
      "id": "sex-talk-contraception-choices",
      "org": "The Sex Talk بالعربي",
      "title": "The Sex Talk بالعربي: Contraception",
      "url": "https://www.instagram.com/thesextalkarabic/"
    },
    {
      "id": "sex-talk-gynecologist-visit",
      "org": "The Sex Talk بالعربي",
      "title": "The Sex Talk بالعربي: Gynecologist visit",
      "url": "https://www.instagram.com/thesextalkarabic/"
    },
    {
      "id": "sex-talk-child-marriage",
      "org": "The Sex Talk بالعربي",
      "title": "The Sex Talk بالعربي: Child marriage",
      "url": "https://www.instagram.com/thesextalkarabic/"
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
        },
        {
          "id": "conscription-exemption",
          "label": "HIV 感染者的义务兵役征召",
          "route": "/guide/conscription-exemption",
          "anchorId": "conscription-exemption",
          "keywords": "义务兵役 征召 豁免 军队 埃及 HIV 感染者 高级委员会 Kobri El-Qobba 医学上不适合服役 conscription exemption military Egypt HIV"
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
          "id": "living-with-hiv-uu",
          "label": "感染后与U=U",
          "route": "/guide/living-with-hiv-uu",
          "anchorId": "living-with-hiv-uu",
          "keywords": "病毒载量 拷贝 测不到 不传播 u=u 感染后 viral load"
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
        },
        {
          "id": "anal-fissure-hemorrhoids",
          "label": "肛裂与痔疮",
          "route": "/guide/anal-fissure-hemorrhoids",
          "anchorId": "anal-fissure-hemorrhoids",
          "keywords": "肛裂 痔疮 直肠出血 排便疼痛 疣 HPV 皮肤科 anal fissure hemorrhoids"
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
          "keywords": "世界卫生组织 CDC 参考文献 WHO CDC references aidsmap"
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
      "id": "conscription-exemption",
      "label": "征召"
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
    },
    {
      "id": "anal-fissure-hemorrhoids",
      "label": "肛裂与痔疮"
    },
    {
      "id": "living-with-hiv-uu",
      "label": "感染后与U=U"
    },
    {
      "id": "hormones-transgender",
      "label": "激素"
    },
    {
      "id": "vaginal-health",
      "label": "阴道"
    },
    {
      "id": "positive-sexual-health",
      "label": "积极健康"
    },
    {
      "id": "female-genital-mutilation",
      "label": "FGM"
    },
    {
      "id": "menstrual-cycle-mood",
      "label": "月经与情绪"
    },
    {
      "id": "beauty-standards",
      "label": "美的标准"
    },
    {
      "id": "contraception-choices",
      "label": "避孕"
    },
    {
      "id": "gynecologist-visit",
      "label": "妇科就诊"
    },
    {
      "id": "child-marriage",
      "label": "童婚"
    }
  ]
}`);export{n as CONTENT_ZH_DATA};
