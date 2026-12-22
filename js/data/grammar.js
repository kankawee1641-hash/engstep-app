export const GRAMMAR_CATEGORIES = [
  { id: 'all', label: 'ทั้งหมด' },
  { id: 'foundation', label: 'ปูพื้นฐาน A1-A2' },
  { id: 'tenses', label: 'Tenses สำคัญ' },
  { id: 'exam', label: 'จุดออกสอบ TOEIC/IELTS' }
];

export const GRAMMAR_LESSONS = [
  {
    id: 'g1',
    title: '1. Parts of Speech (หน้าที่ของคำ 4 ตัวหลัก)',
    category: 'foundation',
    level: 'A1-A2 / TOEIC',
    summary: 'พื้นฐานสำคัญที่สุดในการอ่านประโยคและทำข้อสอบ TOEIC Part 5: รู้ว่าคำไหนเป็น นาม กริยา คุณศัพท์ หรือกริยาวิเศษณ์',
    formula: 'Subject (N) + Verb (V) + Object (N) | Adj ขยาย Noun | Adv ขยาย Verb/Adj',
    points: [
      'Noun (คำนาม): คน สัตว์ สิ่งของ สถานที่ เช่น manager, report, happiness (มักลงท้าย -tion, -ment, -ness)',
      'Verb (คำกริยา): การกระทำหรือสภาพ เช่น work, decide, is/am/are',
      'Adjective (คำคุณศัพท์): ขยายคำนาม วางหน้า Noun หรือหลัง V.to be เช่น a careful driver, She is happy.',
      'Adverb (คำกริยาวิเศษณ์): ขยาย Verb/Adj มักลงท้าย -ly เช่น drive carefully, very good'
    ],
    mistake: 'คนไทยมักใช้ Adjective แทน Adverb เช่น "He speaks English good" ❌ ที่ถูกคือ "He speaks English well" ✅',
    quiz: [
      {
        q: 'She explained the lesson very _______.',
        options: ['clear', 'clearly', 'clarity', 'clearing'],
        answer: 1,
        explain: 'ต้องการ Adverb มาขยายกริยา explained จึงใช้ clearly (อย่างชัดเจน)'
      },
      {
        q: 'The company will hire a _______ assistant.',
        options: ['profession', 'professional', 'professionally', 'professions'],
        answer: 1,
        explain: 'หน้าคำนาม assistant ต้องใช้ Adjective มาขยาย จึงตอบ professional'
      },
      {
        q: 'Thank you for your kind _______.',
        options: ['invite', 'inviting', 'invitation', 'invited'],
        answer: 2,
        explain: 'หลัง your + Adj (kind) ต้องตามด้วยคำนาม (Noun) คือ invitation (คำเชิญ)'
      }
    ]
  },
  {
    id: 'g2',
    title: '2. Present Simple & Present Continuous',
    category: 'tenses',
    level: 'A1-A2',
    summary: 'แยกให้ชัดระหว่าง "เรื่องจริง/ทำเป็นประจำ" กับ "กำลังทำอยู่ตอนนี้"',
    formula: 'Simple: S + V1 (s/es) | Continuous: S + is/am/are + V-ing',
    points: [
      'Present Simple ใช้กับกิจวัตรประจำวัน (every day, always, usually) และความจริงทั่วไป',
      'ถ้าประธานเป็นเอกพจน์ (He, She, It) กริยาต้องเติม -s/-es เช่น She works hard.',
      'Present Continuous ใช้กับสิ่งที่กำลังเกิดขึ้น ณ ตอนนี้ (now, at the moment) เช่น I am studying English now.',
      'คำกริยาบอกความรู้สึก/ความคิด เช่น know, like, want, need มักไม่ใช้รูป -ing'
    ],
    mistake: 'อย่าลืม V.to be หน้า V-ing! เช่น "I working now" ❌ ต้องเป็น "I am working now" ✅',
    quiz: [
      {
        q: 'My brother _______ to work by train every morning.',
        options: ['go', 'goes', 'is going', 'going'],
        answer: 1,
        explain: 'มีคำว่า every morning (กิจวัตร) และ My brother เป็นเอกพจน์ จึงใช้ goes'
      },
      {
        q: 'Be quiet! The baby _______ right now.',
        options: ['sleeps', 'sleep', 'is sleeping', 'slept'],
        answer: 2,
        explain: 'มีคำว่า right now (กำลังเกิดขึ้นตอนนี้) จึงใช้ Present Continuous: is sleeping'
      },
      {
        q: 'I _______ what you mean, so please continue.',
        options: ['understand', 'am understanding', 'understands', 'understanding'],
        answer: 0,
        explain: 'understand เป็นกริยาบอกสภาพความคิด ไม่นิยมใช้รูป -ing จึงใช้ understand'
      }
    ]
  },
  {
    id: 'g3',
    title: '3. Past Simple (เรื่องในอดีตที่จบไปแล้ว)',
    category: 'tenses',
    level: 'A1-A2',
    summary: 'ใช้เล่าเหตุการณ์ที่เกิดขึ้นและจบลงแล้วในอดีต มักมีคำบอกเวลาชัดเจน',
    formula: 'บอกเล่า: S + V2 | ปฏิเสธ/คำถาม: did not (didn\'t) / Did + S + V1',
    points: [
      'คำบอกเวลาอดีต: yesterday, last night/week/year, ...ago, in 2020',
      'กริยาปกติเติม -ed (worked, decided) ส่วนกริยาไม่ปกติต้องจำรูป (go → went, buy → bought)',
      'ข้อควรจำ: เมื่อมี did หรือ didn\'t แล้ว กริยาต้องกลับเป็น V1 (รูปเดิม) เสมอ!'
    ],
    mistake: 'ระวังการใช้ "didn\'t + V2" เช่น "I didn\'t went" ❌ ที่ถูกคือ "I didn\'t go" ✅',
    quiz: [
      {
        q: 'We _______ the client yesterday afternoon.',
        options: ['meet', 'met', 'meeting', 'meets'],
        answer: 1,
        explain: 'มีคำว่า yesterday จึงใช้กริยาช่อง 2 ของ meet คือ met'
      },
      {
        q: 'Did she _______ the email last night?',
        options: ['send', 'sent', 'sends', 'sending'],
        answer: 0,
        explain: 'ในประโยคคำถามที่มี Did แล้ว กริยาต้องกลับเป็นรูปเดิม (V1) คือ send'
      },
      {
        q: 'They _______ finish the project on time last week.',
        options: ['don\'t', 'doesn\'t', 'didn\'t', 'weren\'t'],
        answer: 2,
        explain: 'อดีต + มีกริยาแท้ finish จึงใช้กริยาช่วยปฏิเสธในอดีตคือ didn\'t'
      }
    ]
  },
  {
    id: 'g4',
    title: '4. Modal Verbs (can, could, should, must, will)',
    category: 'foundation',
    level: 'A1-A2 / TOEIC',
    summary: 'กริยาช่วยที่ใช้บ่อยมากทั้งในชีวิตประจำวัน TOEIC และ IELTS Writing',
    formula: 'S + Modal Verb + V1 (Infinitive ไม่เติม s/ed/ing/to)',
    points: [
      'can / could: ความสามารถ หรือขอร้องอย่างสุภาพ (Could you help me?)',
      'should: ควรจะ (แนะนำ) เช่น You should practice speaking every day.',
      'must / have to: ต้อง (จำเป็น/กฎระเบียบ) เช่น All visitors must wear a badge.',
      'will / would: จะ (อนาคต หรือขอร้องสุภาพ Would you like...?)'
    ],
    mistake: 'ห้ามใส่ "to" หลัง Modal Verbs เช่น "You must to go" ❌ ต้องเป็น "You must go" ✅',
    quiz: [
      {
        q: 'All employees must _______ the safety rules.',
        options: ['follow', 'to follow', 'following', 'followed'],
        answer: 0,
        explain: 'หลัง Modal Verb (must) ต้องตามด้วย V1 รูปเดิมเสมอ คือ follow'
      },
      {
        q: 'You look tired. You _______ take a short break.',
        options: ['mustn\'t', 'should', 'can\'t', 'did'],
        answer: 1,
        explain: 'เป็นการให้คำแนะนำว่า "ควรจะ" พักสักหน่อย จึงใช้ should'
      },
      {
        q: '_______ you please speak a little slower?',
        options: ['Should', 'Must', 'Could', 'May'],
        answer: 2,
        explain: 'การขอร้องอย่างสุภาพใช้ Could you please...?'
      }
    ]
  },
  {
    id: 'g5',
    title: '5. Prepositions of Time & Place (in, on, at)',
    category: 'foundation',
    level: 'A1-A2 / TOEIC',
    summary: 'ใช้ให้ถูกทั้งเวลาและสถานที่ ออกสอบ TOEIC Part 5 แทบทุกชุด',
    formula: 'ใหญ่ไปเล็ก: IN (เดือน/ปี/เมือง) → ON (วัน/วันที่/ถนน) → AT (เวลา/จุดเฉพาะ)',
    points: [
      'IN: เดือน (in May), ปี (in 2026), ฤดู, ช่วงเวลา (in the morning), เมือง/ประเทศ (in Bangkok)',
      'ON: วันในสัปดาห์ (on Monday), วันที่ (on June 15), ชื่อถนน (on Sukhumvit Road)',
      'AT: เวลาเป๊ะๆ (at 9:00 AM), at night, จุดเฉพาะ (at the office, at the station)'
    ],
    mistake: 'คนไทยมักใช้ "in Monday" ❌ ที่ถูกคือ "on Monday" ✅ และ "in night" ❌ ที่ถูกคือ "at night" ✅',
    quiz: [
      {
        q: 'The training session starts _______ 9:30 AM.',
        options: ['in', 'on', 'at', 'to'],
        answer: 2,
        explain: 'บอกเวลาเจาะจงเป็นนาฬิกา ใช้ at'
      },
      {
        q: 'Our flight is scheduled _______ Friday morning.',
        options: ['in', 'on', 'at', 'by'],
        answer: 1,
        explain: 'มีชื่อวัน (Friday) กำกับอยู่ แม้จะมี morning ต่อท้ายก็ยังใช้ on'
      },
      {
        q: 'The new branch will open _______ October.',
        options: ['in', 'on', 'at', 'for'],
        answer: 0,
        explain: 'เดือน (October) ใช้ in'
      }
    ]
  },
  {
    id: 'g6',
    title: '6. Comparatives & Superlatives (ขั้นกว่า & ขั้นสุด)',
    category: 'exam',
    level: 'A2 / IELTS / TOEIC',
    summary: 'จำเป็นมากสำหรับ IELTS Writing Task 1 (เปรียบเทียบกราฟ) และ TOEIC',
    formula: 'ขั้นกว่า: Adj-er / more Adj + than | ขั้นสุด: the + Adj-est / most Adj',
    points: [
      'คำสั้น (1 พยางค์): fast → faster than → the fastest',
      'คำยาว (2+ พยางค์): expensive → more expensive than → the most expensive',
      'คำเปลี่ยนรูปพิเศษ: good → better → the best | bad → worse → the worst',
      'คำว่า much / far วางหน้าขั้นกว่าได้เพื่อเน้น เช่น much better, far more convenient'
    ],
    mistake: 'ห้ามใช้ more กับ -er ซ้อนกัน เช่น "more faster" ❌ ต้องเลือกอย่างใดอย่างหนึ่งคือ "faster" ✅',
    quiz: [
      {
        q: 'This laptop is _______ than the old model.',
        options: ['fast', 'faster', 'more fast', 'fastest'],
        answer: 1,
        explain: 'มีคำว่า than แสดงขั้นกว่า และ fast เป็นคำ 1 พยางค์ จึงใช้ faster'
      },
      {
        q: 'She is the _______ speaker in our team.',
        options: ['confident', 'more confident', 'most confident', 'confidentest'],
        answer: 2,
        explain: 'มี the นำหน้าแสดงขั้นสุด และ confident เป็นคำยาว จึงใช้ most confident'
      },
      {
        q: 'Online courses are _______ flexible than classroom lessons.',
        options: ['much', 'more', 'most', 'very'],
        answer: 1,
        explain: 'ขั้นกว่าของคำยาว (flexible) + than ใช้ more flexible'
      }
    ]
  },
  {
    id: 'g7',
    title: '7. Passive Voice Basics (ประธานถูกกระทำ)',
    category: 'exam',
    level: 'TOEIC / IELTS',
    summary: 'โครงสร้างยอดฮิตในข่าว อีเมลธุรกิจ (TOEIC) และงานเขียนทางการ (IELTS)',
    formula: 'S + V.to be (is/am/are/was/were/will be) + V3 (Past Participle)',
    points: [
      'ใช้เมื่อเน้น "สิ่งที่ถูกกระทำ" มากกว่าคนทำ เช่น The report was sent yesterday. (รายงานถูกส่งแล้วเมื่อวาน)',
      'Present Passive: is/are + V3 (English is spoken worldwide.)',
      'Past Passive: was/were + V3 (The flight was delayed.)',
      'Future/Modal Passive: will be / must be + V3 (The form must be signed.)'
    ],
    mistake: 'อย่าลืม V.to be หรือลืมเปลี่ยนเป็น V3 เช่น "The email sent yesterday" (แปลว่าอีเมลส่งตัวเอง!) ❌ ต้องเป็น "The email was sent" ✅',
    quiz: [
      {
        q: 'The contract _______ by the manager yesterday.',
        options: ['signed', 'was signed', 'is signing', 'signs'],
        answer: 1,
        explain: 'สัญญา (contract) ถูกเซ็น (passive) ในอดีต (yesterday) จึงใช้ was signed'
      },
      {
        q: 'All invoices must _______ before Friday.',
        options: ['pay', 'be paid', 'paying', 'paid'],
        answer: 1,
        explain: 'ใบแจ้งหนี้ต้อง "ถูกชำระ" หลัง must จึงใช้ be + V3 คือ be paid'
      },
      {
        q: 'English _______ in many international companies.',
        options: ['uses', 'is used', 'used', 'is using'],
        answer: 1,
        explain: 'ภาษาอังกฤษ "ถูกใช้" (ข้อเท็จจริงปัจจุบัน) จึงใช้ is used'
      }
    ]
  },
  {
    id: 'g8',
    title: '8. Conjunctions vs Prepositions (คำเชื่อมออกสอบบ่อย)',
    category: 'exam',
    level: 'TOEIC / IELTS',
    summary: 'ข้อสอบ TOEIC ชอบออกคู่ Although vs Despite และ Because vs Because of',
    formula: 'Although / Because + ประโยค (S+V) | Despite / Because of + คำนาม (N/V-ing)',
    points: [
      'Although / Even though (แม้ว่า) + S + V → Although it rained, we went out.',
      'Despite / In spite of (แม้ว่า) + Noun/V-ing → Despite the rain, we went out.',
      'Because (เพราะว่า) + S + V → Because he was sick, he stayed home.',
      'Because of / Due to (เพราะว่า) + Noun/V-ing → Because of his illness, he stayed home.'
    ],
    mistake: 'ห้ามใช้ "Although ... but ..." ในประโยคเดียวกัน ❌ เลือกใช้ตัวเดียวพอ ✅',
    quiz: [
      {
        q: '_______ the heavy traffic, she arrived at the meeting on time.',
        options: ['Although', 'Despite', 'Because', 'However'],
        answer: 1,
        explain: 'the heavy traffic เป็นกลุ่มคำนาม (ไม่มี Verb) จึงใช้ Despite'
      },
      {
        q: 'The outdoor event was canceled _______ it rained heavily.',
        options: ['because of', 'due to', 'because', 'despite'],
        answer: 2,
        explain: 'it rained heavily เป็นประโยค (มี S + V) จึงใช้ because'
      },
      {
        q: '_______ he had little experience, he learned very quickly.',
        options: ['Despite', 'Because of', 'Although', 'In spite of'],
        answer: 2,
        explain: 'he had little experience เป็นประโยค (S + V) จึงใช้ Although'
      }
    ]
  }
];
