export const VOCAB_CATEGORIES = [
  { id: 'all', label: 'ทั้งหมด' },
  { id: 'foundation', label: 'A1-A2 พื้นฐาน' },
  { id: 'work', label: 'TOEIC ทำงาน' },
  { id: 'travel', label: 'เดินทาง/ชีวิตจริง' },
  { id: 'academic', label: 'IELTS วิชาการ' },
  { id: 'connectors', label: 'คำเชื่อม Writing' }
];

export const VOCAB_LIST = [
  // A1-A2 Foundation
  {
    id: 'v1', word: 'improve', pos: 'verb', ipa: '/ɪmˈpruːv/', level: 'A1-A2', category: 'foundation',
    thai: 'พัฒนา, ทำให้ดีขึ้น',
    example: 'I want to improve my English skills every day.',
    exampleTh: 'ฉันอยากพัฒนาทักษะภาษาอังกฤษของฉันทุกวัน'
  },
  {
    id: 'v2', word: 'habit', pos: 'noun', ipa: '/ˈhæb.ɪt/', level: 'A1-A2', category: 'foundation',
    thai: 'นิสัย, กิจวัตร',
    example: 'Reading before bed is a good habit.',
    exampleTh: 'การอ่านหนังสือก่อนนอนเป็นนิสัยที่ดี'
  },
  {
    id: 'v3', word: 'decide', pos: 'verb', ipa: '/dɪˈsaɪd/', level: 'A1-A2', category: 'foundation',
    thai: 'ตัดสินใจ',
    example: 'She decided to study abroad next year.',
    exampleTh: 'เธอตัดสินใจไปเรียนต่อต่างประเทศปีหน้า'
  },
  {
    id: 'v4', word: 'explain', pos: 'verb', ipa: '/ɪkˈspleɪn/', level: 'A1-A2', category: 'foundation',
    thai: 'อธิบาย',
    example: 'Could you explain this rule again slowly?',
    exampleTh: 'ช่วยอธิบายกฎข้อนี้อีกครั้งช้าๆ ได้ไหม'
  },
  {
    id: 'v5', word: 'prepare', pos: 'verb', ipa: '/prɪˈpeər/', level: 'A1-A2', category: 'foundation',
    thai: 'เตรียมตัว, เตรียมการ',
    example: 'We need to prepare for the exam.',
    exampleTh: 'เราต้องเตรียมตัวสำหรับการสอบ'
  },
  {
    id: 'v6', word: 'convenient', pos: 'adj', ipa: '/kənˈviː.ni.ənt/', level: 'A2', category: 'foundation',
    thai: 'สะดวกสบาย',
    example: 'Taking the BTS is very convenient in Bangkok.',
    exampleTh: 'การขึ้น BTS สะดวกมากในกรุงเทพฯ'
  },
  {
    id: 'v7', word: 'experience', pos: 'noun', ipa: '/ɪkˈspɪə.ri.əns/', level: 'A2', category: 'foundation',
    thai: 'ประสบการณ์',
    example: 'Working here was a great experience for me.',
    exampleTh: 'การทำงานที่นี่เป็นประสบการณ์ที่ยอดเยี่ยมสำหรับฉัน'
  },
  {
    id: 'v8', word: 'necessary', pos: 'adj', ipa: '/ˈnes.ə.ser.i/', level: 'A2', category: 'foundation',
    thai: 'จำเป็น',
    example: 'Sleep is necessary for good health.',
    exampleTh: 'การนอนหลับจำเป็นต่อสุขภาพที่ดี'
  },
  {
    id: 'v9', word: 'mistake', pos: 'noun', ipa: '/mɪˈsteɪk/', level: 'A1-A2', category: 'foundation',
    thai: 'ข้อผิดพลาด',
    example: 'Do not be afraid of making mistakes when speaking.',
    exampleTh: 'อย่ากลัวที่จะทำผิดพลาดเวลาพูด'
  },
  {
    id: 'v10', word: 'confident', pos: 'adj', ipa: '/ˈkɒn.fɪ.dənt/', level: 'A2', category: 'foundation',
    thai: 'มั่นใจ',
    example: 'Practice helps you feel more confident.',
    exampleTh: 'การฝึกฝนช่วยให้คุณรู้สึกมั่นใจมากขึ้น'
  },

  // TOEIC Work & Business
  {
    id: 'v11', word: 'schedule', pos: 'noun/verb', ipa: '/ˈʃedʒ.uːl/', level: 'TOEIC', category: 'work',
    thai: 'ตารางเวลา, จัดตาราง',
    example: 'The meeting is on my schedule for Monday morning.',
    exampleTh: 'การประชุมอยู่ในตารางเวลาของฉันเช้าวันจันทร์'
  },
  {
    id: 'v12', word: 'deadline', pos: 'noun', ipa: '/ˈded.laɪn/', level: 'TOEIC', category: 'work',
    thai: 'กำหนดส่งงาน',
    example: 'We must finish the report before the deadline.',
    exampleTh: 'เราต้องทำรายงานให้เสร็จก่อนกำหนดส่ง'
  },
  {
    id: 'v13', word: 'colleague', pos: 'noun', ipa: '/ˈkɒl.iːɡ/', level: 'TOEIC', category: 'work',
    thai: 'เพื่อนร่วมงาน',
    example: 'My colleagues are very helpful and friendly.',
    exampleTh: 'เพื่อนร่วมงานของฉันช่วยเหลือดีและเป็นกันเองมาก'
  },
  {
    id: 'v14', word: 'confirm', pos: 'verb', ipa: '/kənˈfɜːm/', level: 'TOEIC', category: 'work',
    thai: 'ยืนยัน',
    example: 'Please confirm your attendance by email.',
    exampleTh: 'กรุณายืนยันการเข้าร่วมทางอีเมล'
  },
  {
    id: 'v15', word: 'attend', pos: 'verb', ipa: '/əˈtend/', level: 'TOEIC', category: 'work',
    thai: 'เข้าร่วม (ประชุม/งาน)',
    example: 'All managers will attend the annual conference.',
    exampleTh: 'ผู้จัดการทุกคนจะเข้าร่วมการประชุมประจำปี'
  },
  {
    id: 'v16', word: 'postpone', pos: 'verb', ipa: '/pəʊstˈpəʊn/', level: 'TOEIC', category: 'work',
    thai: 'เลื่อนออกไป',
    example: 'They had to postpone the launch until next month.',
    exampleTh: 'พวกเขาต้องเลื่อนการเปิดตัวไปเป็นเดือนหน้า'
  },
  {
    id: 'v17', word: 'require', pos: 'verb', ipa: '/rɪˈkwaɪər/', level: 'TOEIC', category: 'work',
    thai: 'ต้องการ, กำหนดให้ต้องมี',
    example: 'This job requires at least two years of experience.',
    exampleTh: 'งานนี้ต้องการประสบการณ์อย่างน้อยสองปี'
  },
  {
    id: 'v18', word: 'available', pos: 'adj', ipa: '/əˈveɪ.lə.bəl/', level: 'TOEIC', category: 'work',
    thai: 'ว่าง, พร้อมใช้งาน, มีอยู่',
    example: 'Are you available for a quick call at 3 PM?',
    exampleTh: 'คุณสะดวกคุยโทรศัพท์สั้นๆ ตอนบ่ายสามไหม'
  },
  {
    id: 'v19', word: 'submit', pos: 'verb', ipa: '/səbˈmɪt/', level: 'TOEIC', category: 'work',
    thai: 'ยื่น, ส่ง (เอกสาร/ใบสมัคร)',
    example: 'Please submit your application form online.',
    exampleTh: 'กรุณายื่นใบสมัครของคุณทางออนไลน์'
  },
  {
    id: 'v20', word: 'provide', pos: 'verb', ipa: '/prəˈvaɪd/', level: 'TOEIC', category: 'work',
    thai: 'จัดหาให้, มอบให้',
    example: 'The company provides free lunch for all staff.',
    exampleTh: 'บริษัทจัดหาอาหารกลางวันฟรีให้พนักงานทุกคน'
  },

  // Travel & Daily Life
  {
    id: 'v21', word: 'reservation', pos: 'noun', ipa: '/ˌrez.əˈveɪ.ʃən/', level: 'A2/TOEIC', category: 'travel',
    thai: 'การจอง (โรงแรม/โต๊ะอาหาร)',
    example: 'I have a hotel reservation under the name Somchai.',
    exampleTh: 'ฉันจองโรงแรมไว้ในชื่อสมชาย'
  },
  {
    id: 'v22', word: 'departure', pos: 'noun', ipa: '/dɪˈpɑː.tʃər/', level: 'TOEIC', category: 'travel',
    thai: 'การออกเดินทาง',
    example: 'Please check the departure gate on the screen.',
    exampleTh: 'กรุณาตรวจสอบประตูทางออกขึ้นเครื่องบนหน้าจอ'
  },
  {
    id: 'v23', word: 'luggage', pos: 'noun', ipa: '/ˈlʌɡ.ɪdʒ/', level: 'A2', category: 'travel',
    thai: 'สัมภาระ, กระเป๋าเดินทาง',
    example: 'Do not leave your luggage unattended.',
    exampleTh: 'อย่าทิ้งสัมภาระของคุณไว้โดยไม่มีคนดูแล'
  },
  {
    id: 'v24', word: 'recommend', pos: 'verb', ipa: '/ˌrek.əˈmend/', level: 'A2/TOEIC', category: 'travel',
    thai: 'แนะนำ',
    example: 'Can you recommend a good local restaurant?',
    exampleTh: 'ช่วยแนะนำร้านอาหารท้องถิ่นดีๆ หน่อยได้ไหม'
  },
  {
    id: 'v25', word: 'receipt', pos: 'noun', ipa: '/rɪˈsiːt/', level: 'A2/TOEIC', category: 'travel',
    thai: 'ใบเสร็จรับเงิน',
    example: 'Keep your receipt in case you want a refund.',
    exampleTh: 'เก็บใบเสร็จไว้เผื่อคุณต้องการขอคืนเงิน'
  },
  {
    id: 'v26', word: 'delay', pos: 'noun/verb', ipa: '/dɪˈleɪ/', level: 'A2/TOEIC', category: 'travel',
    thai: 'ล่าช้า, ทำให้ช้า',
    example: 'The flight was delayed due to heavy rain.',
    exampleTh: 'เที่ยวบินล่าช้าเนื่องจากฝนตกหนัก'
  },

  // IELTS Academic
  {
    id: 'v27', word: 'significant', pos: 'adj', ipa: '/sɪɡˈnɪf.ɪ.kənt/', level: 'IELTS', category: 'academic',
    thai: 'สำคัญ, มีนัยสำคัญ',
    example: 'There was a significant increase in online learning.',
    exampleTh: 'มีการเพิ่มขึ้นอย่างมีนัยสำคัญของการเรียนออนไลน์'
  },
  {
    id: 'v28', word: 'environment', pos: 'noun', ipa: '/ɪnˈvaɪ.rən.mənt/', level: 'A2/IELTS', category: 'academic',
    thai: 'สิ่งแวดล้อม',
    example: 'Plastic waste harms the natural environment.',
    exampleTh: 'ขยะพลาสติกทำลายสิ่งแวดล้อมทางธรรมชาติ'
  },
  {
    id: 'v29', word: 'benefit', pos: 'noun/verb', ipa: '/ˈben.ɪ.fɪt/', level: 'IELTS', category: 'academic',
    thai: 'ประโยชน์, ได้รับประโยชน์',
    example: 'Regular exercise brings many health benefits.',
    exampleTh: 'การออกกำลังกายสม่ำเสมอให้ประโยชน์ต่อสุขภาพมากมาย'
  },
  {
    id: 'v30', word: 'advantage', pos: 'noun', ipa: '/ədˈvɑːn.tɪdʒ/', level: 'IELTS', category: 'academic',
    thai: 'ข้อได้เปรียบ, ข้อดี',
    example: 'One major advantage of public transport is lower cost.',
    exampleTh: 'ข้อดีหลักอย่างหนึ่งของขนส่งสาธารณะคือค่าใช้จ่ายที่ถูกกว่า'
  },
  {
    id: 'v31', word: 'reduce', pos: 'verb', ipa: '/rɪˈdʒuːs/', level: 'IELTS', category: 'academic',
    thai: 'ลดลง',
    example: 'Governments should reduce air pollution in big cities.',
    exampleTh: 'รัฐบาลควรลดมลพิษทางอากาศในเมืองใหญ่'
  },
  {
    id: 'v32', word: 'solution', pos: 'noun', ipa: '/səˈluː.ʃən/', level: 'IELTS', category: 'academic',
    thai: 'ทางออก, วิธีแก้ปัญหา',
    example: 'Education is a long-term solution to poverty.',
    exampleTh: 'การศึกษาเป็นทางออกระยะยาวสำหรับความยากจน'
  },
  {
    id: 'v33', word: 'research', pos: 'noun/verb', ipa: '/rɪˈsɜːtʃ/', level: 'IELTS', category: 'academic',
    thai: 'งานวิจัย, ค้นคว้า',
    example: 'Recent research shows that sleep affects memory.',
    exampleTh: 'งานวิจัยล่าสุดชี้ว่าการนอนหลับส่งผลต่อความจำ'
  },
  {
    id: 'v34', word: 'affect', pos: 'verb', ipa: '/əˈfekt/', level: 'IELTS', category: 'academic',
    thai: 'ส่งผลกระทบต่อ',
    example: 'Climate change affects farmers around the world.',
    exampleTh: 'การเปลี่ยนแปลงสภาพภูมิอากาศส่งผลกระทบต่อเกษตรกรทั่วโลก'
  },

  // Connectors for Writing & Speaking
  {
    id: 'v35', word: 'however', pos: 'adv', ipa: '/haʊˈev.ər/', level: 'A2/IELTS', category: 'connectors',
    thai: 'อย่างไรก็ตาม (ใช้เชื่อมประโยคขัดแย้ง)',
    example: 'The plan is expensive. However, it is very effective.',
    exampleTh: 'แผนนี้มีค่าใช้จ่ายสูง อย่างไรก็ตาม มันได้ผลดีมาก'
  },
  {
    id: 'v36', word: 'therefore', pos: 'adv', ipa: '/ˈðeə.fɔːr/', level: 'TOEIC/IELTS', category: 'connectors',
    thai: 'ดังนั้น (บอกผลลัพธ์)',
    example: 'He studied hard; therefore, he passed the exam.',
    exampleTh: 'เขาตั้งใจเรียนหนัก ดังนั้นเขาจึงสอบผ่าน'
  },
  {
    id: 'v37', word: 'although', pos: 'conj', ipa: '/ɔːlˈðəʊ/', level: 'A2/IELTS', category: 'connectors',
    thai: 'ถึงแม้ว่า',
    example: 'Although it was raining, we went for a walk.',
    exampleTh: 'ถึงแม้ว่าฝนจะตก พวกเราก็ออกไปเดินเล่น'
  },
  {
    id: 'v38', word: 'in addition', pos: 'phrase', ipa: '/ɪn əˈdɪʃ.ən/', level: 'IELTS', category: 'connectors',
    thai: 'นอกจากนี้',
    example: 'In addition, learning English opens up job opportunities.',
    exampleTh: 'นอกจากนี้ การเรียนภาษาอังกฤษยังเปิดโอกาสในการทำงาน'
  },
  {
    id: 'v39', word: 'for example', pos: 'phrase', ipa: '/fɔːr ɪɡˈzɑːm.pəl/', level: 'A1-A2', category: 'connectors',
    thai: 'ตัวอย่างเช่น',
    example: 'You can eat healthy snacks, for example, apples or nuts.',
    exampleTh: 'คุณสามารถกินของว่างเพื่อสุขภาพ ตัวอย่างเช่น แอปเปิลหรือถั่ว'
  },
  {
    id: 'v40', word: 'because of', pos: 'prep', ipa: '/bɪˈkɒz əv/', level: 'A2/TOEIC', category: 'connectors',
    thai: 'เพราะว่า (+ คำนาม)',
    example: 'The game was canceled because of the storm.',
    exampleTh: 'การแข่งขันถูกยกเลิกเพราะพายุ'
  }
];
