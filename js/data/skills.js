export const LISTENING_EXERCISES = [
  {
    id: 'l1',
    category: 'A1-A2 พื้นฐาน',
    title: 'สั่งกาแฟและถามราคา (Daily Conversation)',
    audioText: 'Good morning! Could I have a medium iced latte, please? Also, how much is that chocolate muffin? Thank you, I will pay by card.',
    thaiScript: 'สวัสดีตอนเช้า! ขอไอซ์ลาเต้แก้วกลางหนึ่งแก้วครับ แล้วมัฟฟินช็อกโกแลตชิ้นนั้นราคาเท่าไหร่ครับ? ขอบคุณครับ ผมจ่ายด้วยบัตรนะ',
    question: 'What does the speaker want to buy?',
    options: [
      'A large hot tea and a sandwich',
      'A medium iced latte and a chocolate muffin',
      'Two iced coffees and a cake',
      'Only a bottle of water'
    ],
    answer: 1,
    explain: 'ผู้พูดสั่ง "a medium iced latte" และถามราคา "chocolate muffin"'
  },
  {
    id: 'l2',
    category: 'A1-A2 พื้นฐาน',
    title: 'นัดหมายเวลาเจอกัน (Making Plans)',
    audioText: 'Hi Lisa, are you free this Saturday afternoon? Let us meet at the Central library at two thirty so we can study English together.',
    thaiScript: 'สวัสดีลิซ่า บ่ายวันเสาร์นี้ว่างไหม? เรามาเจอกันที่ห้องสมุดกลางตอนบ่ายสองครึ่งนะ จะได้อ่านภาษาอังกฤษด้วยกัน',
    question: 'What time will they meet?',
    options: ['1:30 PM', '2:00 PM', '2:30 PM', '3:30 PM'],
    answer: 2,
    explain: 'ในเสียงพูดว่า "at two thirty" ซึ่งหมายถึง 2:30 PM (บ่ายสองครึ่ง)'
  },
  {
    id: 'l3',
    category: 'TOEIC ทำงาน',
    title: 'เลื่อนเวลาประชุม (Office Announcement)',
    audioText: 'Attention please. The weekly marketing meeting originally scheduled for ten o clock has been postponed until two PM in Conference Room B because the manager is stuck in traffic.',
    thaiScript: 'โปรดทราบ การประชุมการตลาดประจำสัปดาห์ที่เดิมนัดไว้สิบโมงเช้า ถูกเลื่อนไปเป็นบ่ายสองโมงที่ห้องประชุม B เนื่องจากผู้จัดการรถติด',
    question: 'Why was the meeting postponed?',
    options: [
      'Conference Room B is closed',
      'The manager is stuck in traffic',
      'The marketing team is on holiday',
      'The projector is broken'
    ],
    answer: 1,
    explain: 'คำว่า postponed = เลื่อนออกไป และเหตุผลคือ "because the manager is stuck in traffic"'
  },
  {
    id: 'l4',
    category: 'TOEIC ทำงาน',
    title: 'ฝากข้อความทางโทรศัพท์ (Voicemail)',
    audioText: 'Hello, this is David from Acme Supplies. I am calling to confirm your order of fifty office chairs. They will be delivered on Thursday morning. Please call me back at five five five, zero one nine two.',
    thaiScript: 'สวัสดีครับ เดวิดจากบริษัท Acme Supplies โทรมาเพื่อยืนยันคำสั่งซื้อเก้าอี้สำนักงาน 50 ตัว จะจัดส่งเช้าวันพฤหัสบดี รบกวนโทรกลับที่เบอร์ 555-0192',
    question: 'When will the office chairs be delivered?',
    options: [
      'Tuesday afternoon',
      'Wednesday morning',
      'Thursday morning',
      'Friday afternoon'
    ],
    answer: 2,
    explain: 'ผู้พูดแจ้งว่า "They will be delivered on Thursday morning."'
  },
  {
    id: 'l5',
    category: 'IELTS วิชาการ',
    title: 'ลงทะเบียนห้องสมุดมหาวิทยาลัย (IELTS Section 1)',
    audioText: 'Welcome to the university library. To register for a student card, please bring your passport and proof of address. The library opens at eight AM on weekdays and closes at nine PM.',
    thaiScript: 'ยินดีต้อนรับสู่ห้องสมุดมหาวิทยาลัย เพื่อลงทะเบียนบัตรนักศึกษา กรุณานำพาสปอร์ตและหลักฐานที่อยู่มาด้วย ห้องสมุดเปิด 8 โมงเช้าในวันธรรมดา และปิด 3 ทุ่ม',
    question: 'What two documents must a student bring to register?',
    options: [
      'Student ID and bank statement',
      'Passport and proof of address',
      'Driver license and photo',
      'Email confirmation and cash'
    ],
    answer: 1,
    explain: 'IELTS Section 1 มักถามรายละเอียดเอกสาร: "bring your passport and proof of address"'
  }
];

export const SPEAKING_EXERCISES = [
  {
    id: 's1',
    category: 'A1-A2 พื้นฐาน',
    title: 'แนะนำตัวสั้นๆ (Self Introduction)',
    prompt: 'ลองกดไมค์แล้วพูดแนะนำตัวเองตามประโยคตัวอย่าง (หรือปรับเป็นชื่อ/อาชีพของคุณ):',
    targetSentence: 'Hello, my name is Alex. I live in Bangkok and I am learning English to improve my career.',
    thaiHint: 'สวัสดี ฉันชื่ออเล็กซ์ ฉันอาศัยอยู่ในกรุงเทพฯ และกำลังเรียนภาษาอังกฤษเพื่อพัฒนาอาชีพของฉัน',
    tip: 'เน้นออกเสียงคำว่า improve (อิม-พรูฟ) และ career (คะ-เรียร์) ให้ชัด ไม่ต้องรีบพูด'
  },
  {
    id: 's2',
    category: 'A1-A2 พื้นฐาน',
    title: 'ขอให้คนพูดช้าลง (Daily Survival)',
    prompt: 'ฝึกพูดประโยคนี้เมื่อฟังเจ้าของภาษาไม่ทัน:',
    targetSentence: 'Excuse me, could you speak a little slower, please? I am still learning English.',
    thaiHint: 'ขอโทษครับ ช่วยพูดช้าลงอีกนิดได้ไหมครับ ผมยังกำลังเรียนภาษาอังกฤษอยู่',
    tip: 'ขึ้นเสียงสูงนิดหน่อยตรงคำว่า please เพื่อให้ฟังดูสุภาพเป็นธรรมชาติ'
  },
  {
    id: 's3',
    category: 'TOEIC ทำงาน',
    title: 'ตอบรับและขอเลื่อนนัดอย่างสุภาพ',
    prompt: 'ฝึกพูดประโยคที่ใช้บ่อยในการทำงานและสอบ TOEIC Speaking:',
    targetSentence: 'Thank you for your email. Unfortunately, I am not available on Monday, so could we reschedule for Tuesday morning?',
    thaiHint: 'ขอบคุณสำหรับอีเมลครับ น่าเสียดายที่วันจันทร์ผมไม่สะดวก เราขอเลื่อนเป็นเช้าวันอังคารได้ไหมครับ?',
    tip: 'ฝึกออกเสียง available (อะ-เว-ละ-เบิล) และ reschedule (รี-สเก็ด-จูล) ให้คล่อง'
  },
  {
    id: 's4',
    category: 'IELTS Speaking',
    title: 'IELTS Part 1: งานอดิเรก (Hobbies)',
    prompt: 'ตอบคำถามยอดฮิต "What do you like to do in your free time?" ด้วยโครงสร้าง 2 ประโยค:',
    targetSentence: 'In my free time, I enjoy listening to podcasts because it helps me relax and learn new vocabulary.',
    thaiHint: 'ในเวลาว่าง ฉันชอบฟังพอดแคสต์ เพราะช่วยให้ฉันผ่อนคลายและได้เรียนรู้คำศัพท์ใหม่ๆ',
    tip: 'IELTS Part 1 ควรตอบ 2-3 ประโยคเสมอ อย่าตอบแค่ "I like music." ใช้คำเชื่อม because เพื่อขยายเหตุผล'
  },
  {
    id: 's5',
    category: 'IELTS Speaking',
    title: 'IELTS Part 2: แสดงความคิดเห็น (Opinion)',
    prompt: 'ฝึกพูดแสดงความเห็นแบบง่ายแต่ได้คะแนนดี:',
    targetSentence: 'In my opinion, learning English is very important because it allows people to communicate worldwide.',
    thaiHint: 'ในความเห็นของฉัน การเรียนภาษาอังกฤษสำคัญมาก เพราะช่วยให้ผู้คนสื่อสารกันได้ทั่วโลก',
    tip: 'ใช้วลีเปิด "In my opinion," หรือ "From my point of view," จะช่วยให้คุณมีเวลาคิดคำถัดไป'
  }
];

export const WRITING_EXERCISES = [
  {
    id: 'w1',
    category: 'A1-A2 พื้นฐาน',
    title: 'เขียนเล่ากิจวัตรประจำวัน (3-5 ประโยค)',
    instruction: 'เขียนเล่าว่าในหนึ่งวันคุณทำอะไรบ้าง โดยใช้ Present Simple (เช่น I wake up at..., I go to work..., In the evening I...) อย่างน้อย 25 คำ',
    keywords: ['wake up', 'morning', 'work', 'evening'],
    modelAnswer: 'Every day, I wake up at seven o clock and have a quick breakfast. Then I take the train to work. In the evening, I usually cook dinner and study English for thirty minutes before going to bed.',
    thaiTip: 'เช็ก: ประธาน I + กริยาช่อง 1 ไม่ต้องเติม s, ใช้ at กับเวลา, ใช้ in the morning/evening'
  },
  {
    id: 'w2',
    category: 'TOEIC Writing',
    title: 'เขียนอีเมลสั้นขอนัดประชุม (TOEIC Email)',
    instruction: 'เขียนอีเมลถึงเพื่อนร่วมงาน (คุณ Sarah) เพื่อขอนัดประชุมเรื่องโปรเจกต์ใหม่ในวันพฤหัสบดีเวลา 10:00 น. และขอให้ตอบกลับยืนยัน (30-50 คำ)',
    keywords: ['Dear', 'meeting', 'Thursday', 'confirm'],
    modelAnswer: 'Dear Sarah,\n\nI would like to schedule a short meeting to discuss our new project. Are you available this Thursday at 10:00 AM? Please let me know if this time works for you and confirm your attendance.\n\nBest regards,\nAlex',
    thaiTip: 'โครงสร้างอีเมล TOEIC: คำขึ้นต้น (Dear...) → จุดประสงค์ (I would like to...) → วันเวลา → ขอให้ยืนยัน (Please confirm...) → ลงท้าย (Best regards,)'
  },
  {
    id: 'w3',
    category: 'IELTS Writing',
    title: 'IELTS Task 2: เขียนย่อหน้าแสดงความเห็น (Opinion Paragraph)',
    instruction: 'หัวข้อ: "Some people think learning English online is better than in a classroom. Do you agree?" ลองเขียน 1 ย่อหน้า (40-70 คำ) โดยใช้คำเชื่อม First / However / Therefore',
    keywords: ['opinion', 'convenient', 'however', 'therefore'],
    modelAnswer: 'In my opinion, learning English online is more convenient than studying in a traditional classroom. First, students can learn anytime and save travel time. However, some learners may miss face-to-face speaking practice. Therefore, combining online apps with speaking practice is the best solution.',
    thaiTip: 'สูตรย่อหน้า IELTS (PEEL): Point (บอกความเห็น) → Explain (อธิบาย/ให้เหตุผล) → Example (ยกตัวอย่าง) → Link (สรุปด้วย Therefore)'
  }
];
