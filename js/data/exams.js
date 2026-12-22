export const EXAM_SETS = [
  {
    id: 'exam-a1',
    title: 'แบบทดสอบวัดระดับปูพื้นฐาน (A1–A2)',
    badge: 'A1-A2 Foundation',
    badgeClass: 'badge-a1',
    durationSec: 300,
    description: 'เช็กความแม่นยำ Grammar พื้นฐานและคำศัพท์ที่ใช้บ่อย 8 ข้อ (จับเวลา 5 นาที)',
    questions: [
      {
        type: 'grammar',
        q: 'She _______ coffee every morning before work.',
        options: ['drink', 'drinks', 'is drinking', 'drank'],
        answer: 1,
        explain: 'every morning เป็นกิจวัตรประจำวัน และประธาน She เป็นเอกพจน์ จึงใช้ drinks'
      },
      {
        type: 'vocab',
        q: 'Taking the skytrain is very _______ because it avoids traffic.',
        options: ['convenient', 'mistake', 'heavy', 'nervous'],
        answer: 0,
        explain: 'convenient แปลว่า สะดวกสบาย (รถไฟฟ้าสะดวกเพราะเลี่ยงรถติดได้)'
      },
      {
        type: 'grammar',
        q: 'We _______ to Chiang Mai last December.',
        options: ['go', 'goes', 'went', 'going'],
        answer: 2,
        explain: 'มีคำว่า last December (อดีตที่จบแล้ว) ใช้ V2 ของ go คือ went'
      },
      {
        type: 'grammar',
        q: 'You _______ bring your passport to the airport.',
        options: ['must', 'must to', 'musting', 'are must'],
        answer: 0,
        explain: 'หลัง Modal Verb (must) ตามด้วย V1 ทันที ไม่ต้องมี to'
      },
      {
        type: 'vocab',
        q: 'Could you _______ this word in simple English?',
        options: ['explain', 'decide', 'borrow', 'arrive'],
        answer: 0,
        explain: 'explain แปลว่า อธิบาย (ช่วยอธิบายคำนี้เป็นภาษาอังกฤษง่ายๆ ได้ไหม)'
      },
      {
        type: 'grammar',
        q: 'My birthday is _______ July 12th.',
        options: ['in', 'on', 'at', 'by'],
        answer: 1,
        explain: 'วันที่เจาะจง (July 12th) ใช้คำบุพบท on'
      },
      {
        type: 'grammar',
        q: 'I didn\'t _______ the movie yesterday.',
        options: ['watched', 'watches', 'watch', 'watching'],
        answer: 2,
        explain: 'หลัง didn\'t ต้องใช้กริยาช่อง 1 รูปเดิมเสมอ คือ watch'
      },
      {
        type: 'vocab',
        q: 'Practice every day will make you more _______.',
        options: ['confident', 'expensive', 'hungry', 'crowded'],
        answer: 0,
        explain: 'confident แปลว่า มั่นใจ (การฝึกทุกวันจะทำให้คุณมั่นใจมากขึ้น)'
      }
    ]
  },
  {
    id: 'exam-toeic',
    title: 'TOEIC Mini-Mock Test (Part 2, 5 & 7)',
    badge: 'TOEIC Prep',
    badgeClass: 'badge-toeic',
    durationSec: 420,
    description: 'จำลองข้อสอบ TOEIC: ฟังถาม-ตอบ (Part 2), เติมคำ (Part 5) และอ่านอีเมลสั้น (Part 7) 8 ข้อ',
    questions: [
      {
        type: 'listening',
        audioText: 'Where is the quarterly sales report?',
        q: '🎧 กดฟังคำถามแล้วเลือกคำตอบที่เหมาะสมที่สุด (TOEIC Part 2):',
        options: [
          'It is on your desk.',
          'Yes, I sold five of them.',
          'At three o clock tomorrow.'
        ],
        answer: 0,
        explain: 'คำถามขึ้นต้นด้วย "Where" (ที่ไหน) คำตอบต้องบอกสถานที่คือ "It is on your desk."'
      },
      {
        type: 'listening',
        audioText: 'When will the new software be installed?',
        q: '🎧 กดฟังคำถามแล้วเลือกคำตอบที่เหมาะสมที่สุด (TOEIC Part 2):',
        options: [
          'By the IT department.',
          'Next Monday morning.',
          'No, it is quite expensive.'
        ],
        answer: 1,
        explain: 'คำถามขึ้นต้นด้วย "When" (เมื่อไหร่) จึงตอบช่วงเวลาคือ "Next Monday morning."'
      },
      {
        type: 'grammar',
        q: 'All applicants must _______ their resumes before Friday.',
        options: ['submit', 'submission', 'submitted', 'submitting'],
        answer: 0,
        explain: 'หลัง Modal Verb (must) ต้องเป็นกริยาช่อง 1 (V1) คือ submit (ยื่น/ส่ง)'
      },
      {
        type: 'grammar',
        q: 'Ms. Tanaka spoke _______ during the presentation.',
        options: ['confident', 'confidence', 'confidently', 'confide'],
        answer: 2,
        explain: 'ต้องการ Adverb มาขยายกริยา spoke จึงใช้ confidently (อย่างมั่นใจ)'
      },
      {
        type: 'grammar',
        q: '_______ the heavy rain, the outdoor company picnic was still held.',
        options: ['Although', 'Despite', 'Because', 'However'],
        answer: 1,
        explain: 'the heavy rain เป็นกลุ่มคำนาม (ไม่มี Verb) และความหมายขัดแย้ง จึงใช้ Despite'
      },
      {
        type: 'grammar',
        q: 'The updated price list _______ to all clients yesterday.',
        options: ['sent', 'was sent', 'is sending', 'sends'],
        answer: 1,
        explain: 'รายการราคา "ถูกส่ง" (Passive Voice) ในอดีต (yesterday) จึงใช้ was sent'
      },
      {
        type: 'reading',
        passage: 'MEMO: To all staff. Please note that the main elevator will be closed for maintenance this Wednesday from 1:00 PM to 4:00 PM. During this time, please use the stairs or the east-wing elevator.',
        q: 'Why will the main elevator be closed on Wednesday?',
        options: [
          'Because of a staff meeting',
          'For maintenance',
          'Because the building is closed',
          'To save electricity'
        ],
        answer: 1,
        explain: 'ในประกาศระบุชัดเจนว่า "closed for maintenance" (ปิดเพื่อซ่อมบำรุง)'
      },
      {
        type: 'reading',
        passage: 'MEMO: To all staff. Please note that the main elevator will be closed for maintenance this Wednesday from 1:00 PM to 4:00 PM. During this time, please use the stairs or the east-wing elevator.',
        q: 'How long will the maintenance last?',
        options: ['One hour', 'Two hours', 'Three hours', 'All day'],
        answer: 2,
        explain: 'ตั้งแต่ 1:00 PM ถึง 4:00 PM รวมระยะเวลา 3 ชั่วโมง (Three hours)'
      }
    ]
  },
  {
    id: 'exam-ielts',
    title: 'IELTS Mini-Mock Test (Listening & Reading)',
    badge: 'IELTS Prep',
    badgeClass: 'badge-ielts',
    durationSec: 480,
    description: 'จำลองข้อสอบ IELTS: ฟังจับใจความ และ Academic Reading (True/False/Not Given & คำศัพท์วิชาการ) 6 ข้อ',
    questions: [
      {
        type: 'listening',
        audioText: 'The city museum offers free entry for university students every Tuesday. On other days, a standard ticket costs twelve pounds, while children under twelve enter for free.',
        q: '🎧 กดฟังแล้วตอบคำถาม: When can university students enter the museum for free?',
        options: ['Every Monday', 'Every Tuesday', 'Every weekend', 'Only on holidays'],
        answer: 1,
        explain: 'เสียงพูดระบุว่า "free entry for university students every Tuesday"'
      },
      {
        type: 'reading',
        passage: 'PASSAGE: Urban Green Spaces. Recent studies indicate that parks and trees in big cities do more than just look attractive. They significantly reduce summer temperatures and improve mental health for residents. However, building new parks in crowded city centers is often expensive due to high land prices.',
        q: 'TRUE, FALSE, or NOT GIVEN: Parks in big cities help lower temperatures in summer.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        answer: 0,
        explain: 'ในบทความระบุว่า "They significantly reduce summer temperatures" ตรงกับคำถาม จึงตอบ TRUE'
      },
      {
        type: 'reading',
        passage: 'PASSAGE: Urban Green Spaces. Recent studies indicate that parks and trees in big cities do more than just look attractive. They significantly reduce summer temperatures and improve mental health for residents. However, building new parks in crowded city centers is often expensive due to high land prices.',
        q: 'TRUE, FALSE, or NOT GIVEN: Building parks in city centers is cheap and easy.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        answer: 1,
        explain: 'บทความบอกว่า "often expensive due to high land prices" ซึ่งขัดแย้งกับคำว่า cheap จึงตอบ FALSE'
      },
      {
        type: 'reading',
        passage: 'PASSAGE: Urban Green Spaces. Recent studies indicate that parks and trees in big cities do more than just look attractive. They significantly reduce summer temperatures and improve mental health for residents. However, building new parks in crowded city centers is often expensive due to high land prices.',
        q: 'TRUE, FALSE, or NOT GIVEN: Most city residents visit parks every Sunday morning.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        answer: 2,
        explain: 'บทความไม่ได้พูดถึงความถี่หรือวันอาทิตย์เลย จึงตอบ NOT GIVEN'
      },
      {
        type: 'vocab',
        q: 'Academic Word: Which word is closest in meaning to "important / large enough to notice"?',
        options: ['significant', 'convenient', 'delayed', 'available'],
        answer: 0,
        explain: 'significant เป็นคำศัพท์วิชาการยอดฮิตใน IELTS แปลว่า สำคัญ / มีนัยสำคัญ'
      },
      {
        type: 'grammar',
        q: 'IELTS Writing Grammar: Public transport is _______ more affordable than owning a private car.',
        options: ['much', 'many', 'very', 'most'],
        answer: 0,
        explain: 'ใช้ much ขยายหน้าขั้นกว่า (more affordable) เพื่อเน้นว่า "ถูกกว่ามาก"'
      }
    ]
  }
];
