// ข้อมูลพอร์ตโฟลิโอของภูริณัฐ สมศรี
function portfolioPhoto(filename, alt, original) {
  const directory = "assets/phurinatIO/images/";
  return { src: directory + filename, alt, original: original && directory + original };
}

const portrait = portfolioPhoto("phurinat-profile.webp", "ภูริณัฐ สมศรี ในชุดนักศึกษา", "phurinat-profile.png");
const injectSimPhotos = [
  portfolioPhoto("injectsim-vr.jpg", "ทีมพัฒนา InjectSim VR หน้าบูธจัดแสดง"),
  portfolioPhoto("injectsim-preparation.webp", "ทดลองโปรแกรมและอุปกรณ์ VR ร่วมกับทีมก่อนนำเสนอ", "injectsim-preparation.jpg"),
  portfolioPhoto("injectsim-booth.webp", "จอแสดงผลงาน อุปกรณ์ VR และเอกสารที่บูธนำเสนอ", "injectsim-booth.jpg"),
  portfolioPhoto("injectsim-presentation.webp", "สาธิตการใช้งาน InjectSim VR ต่อคณะกรรมการ"),
  portfolioPhoto("injectsim-nsc-result.webp", "ประกาศผลทุนรอบนำเสนอผลงาน NSC 2026 ระดับภาคตะวันออกเฉียงเหนือ", "injectsim-nsc-result.jpg")
];
const swapwaiAward = portfolioPhoto("profile.png", "ทีม SWAPWAI รับรางวัลในการแข่งขัน UDRU Startup Pitching");
const regionalPitching = [
  portfolioPhoto("startup-regional-pitching.jpg", "ทีม SWAPWAI นำเสนอแผนการตลาดต่อคณะกรรมการรอบ Regional Pitching"),
  portfolioPhoto("startup-regional-team.jpg", "สมาชิกทีม SWAPWAI ในห้องจัดงาน Startup Thailand League"),
  portfolioPhoto("St.png", "ทีม SWAPWAI ที่อุทยานวิทยาศาสตร์ มหาวิทยาลัยขอนแก่น")
];

window.PORTFOLIO = {
  profile: {
    name: "ภูริณัฐ สมศรี",
    role: "Computer Science Student | Data Science",
    avatar: portrait.src,
    images: [portrait],
    resume: "assets/phurinatIO/phurinat-somsri-resume.pdf",
    email: "Phurinatssx@gmail.com",
    phone: "062-153-1976",
    field: "วิทยาการคอมพิวเตอร์",
    socials: [
      { label: "GitHub", icon: "logo-github", url: "https://github.com/phurinatNT" },
      { label: "เว็บไซต์", icon: "globe-outline", url: "https://phurinatnt.github.io" }
    ]
  },

  about: [
    "ผมเป็นนักศึกษาชั้นปีที่ 3 สาขาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยราชภัฏอุดรธานี สนใจวิทยาการข้อมูล การวิเคราะห์ข้อมูล การเรียนรู้ของเครื่อง และปัญญาประดิษฐ์",
    "ผมได้ฝึกเตรียมข้อมูล สำรวจข้อมูล และสื่อสารผลด้วยภาพผ่านโครงงานในรายวิชา เช่น StayWise ที่ผมนำข้อมูลการจองโรงแรมมาสร้างโมเดลประเมินการยกเลิกการจอง ผมกำลังมองหาที่ฝึกงานด้าน Data Science เพื่อนำทักษะเหล่านี้ไปใช้กับโจทย์ทางธุรกิจจริง"
  ],
  services: [
    { title: "Data Science", text: "วิทยาการข้อมูล", icon: "layers-outline" },
    { title: "Data Analytics", text: "การวิเคราะห์ข้อมูล", icon: "stats-chart-outline" },
    { title: "Machine Learning", text: "การเรียนรู้ของเครื่อง", icon: "scan-outline" },
    { title: "Artificial Intelligence", text: "ปัญญาประดิษฐ์", icon: "layers-outline" },
    { title: "Web Development", text: "การพัฒนาเว็บไซต์", icon: "code-slash-outline" },
    { title: "Business Intelligence", text: "การวิเคราะห์ข้อมูลทางธุรกิจ", icon: "stats-chart-outline" }
  ],
  tools: [],

  activities: [
    {
      title: "NSC 2026 ครั้งที่ 28", subtitle: "ทุนระดับภาคตะวันออกเฉียงเหนือ",
      description: "นำเสนอ InjectSim VR ที่อุทยานวิทยาศาสตร์ภาคตะวันออกเฉียงเหนือ 1 โครงงานผ่านรอบนำเสนอผลงานและได้รับทุนระดับภูมิภาค",
      images: [portfolioPhoto("nsc-event.jpg", "ผู้เข้าร่วมกิจกรรม NSC หน้าอาคารอุทยานวิทยาศาสตร์ภาคตะวันออกเฉียงเหนือ 1"), ...injectSimPhotos]
    },
    {
      title: "UDRU Startup Pitching", subtitle: "รางวัลรองชนะเลิศอันดับ 2",
      description: "ทีม SWAPWAI ได้รับคัดเลือกเป็น 1 ใน 5 ทีมตัวแทนระดับภูมิภาค", images: [swapwaiAward]
    },
    {
      title: "Startup Thailand League", subtitle: "Regional Pitching",
      description: "เข้าร่วมนำเสนอแนวคิดธุรกิจกับทีม SWAPWAI ในรอบ Regional Pitching ณ อุทยานวิทยาศาสตร์ มหาวิทยาลัยขอนแก่น",
      images: regionalPitching
    },
    {
      title: "Robot Programming", subtitle: "VEXcode VR", description: "ศึกษาการเขียนโปรแกรมควบคุมหุ่นยนต์ด้วย VEXcode VR และเตรียมนำเสนอร่วมกับทีม",
      images: [
        portfolioPhoto("Rb.png", "เตรียมนำเสนองานเขียนโปรแกรมควบคุมหุ่นยนต์"),
        portfolioPhoto("robot-programming-preparation.jpg", "ทดลองโปรแกรมจำลองหุ่นยนต์ร่วมกันในห้องเรียน"),
        portfolioPhoto("robot-programming-vexcode.jpg", "คำสั่งแบบบล็อกและสนามจำลองหุ่นยนต์ใน VEXcode VR")
      ]
    }
  ],
  certificates: [],
  education: [
    { title: "ปริญญาตรี · วิทยาการคอมพิวเตอร์", period: "2567 – ปัจจุบัน", text: "คณะวิทยาศาสตร์ มหาวิทยาลัยราชภัฏอุดรธานี\nกำลังศึกษาชั้นปีที่ 3 · GPAX 2.98" },
    { title: "มัธยมศึกษาตอนปลาย (ม.6)", period: "2564 – 2567", text: "แผนการเรียนวิทยาศาสตร์และคณิตศาสตร์\nโรงเรียนประจักษ์ศิลปาคาร" }
  ],
  experience: [
    {
      title: "StayWise · วิเคราะห์ข้อมูลการจองโรงแรม",
      period: "2568 – 2569",
      text: "ใช้ข้อมูลจำนวนวันจองล่วงหน้า จำนวนคืนที่เข้าพัก และสถานะมัดจำ เพื่อจำแนกการจองด้วยโมเดล Decision Tree และแสดงผลทดสอบในเว็บแอป Streamlit"
    },
    {
      title: "InjectSim VR · ทดสอบและสาธิตระบบร่วมกับทีม",
      period: "2568 – 2569 · NSC 2026",
      text: "ร่วมทดสอบสื่อจำลองการฝึกฉีดยาและสาธิตการใช้งานต่อคณะกรรมการ โครงงานได้รับทุนระดับภาคตะวันออกเฉียงเหนือ"
    },
    {
      title: "TravelUD · พัฒนาเว็บไซต์ท่องเที่ยวจังหวัดอุดรธานี",
      period: "2567 – 2568",
      text: "พัฒนาเว็บไซต์แนะนำสถานที่ท่องเที่ยว พร้อมระบบเข้าสู่ระบบสำหรับเข้าถึงเนื้อหาภายในเว็บไซต์"
    }
  ],
  skillGroups: [
    {
      title: "ภาษาโปรแกรม",
      items: [
        { name: "Python", image: "assets/images/tools/python.svg" },
        { name: "PHP", image: "assets/images/tools/php.svg" },
        { name: "SQL", image: "assets/images/tools/database.svg" },
        { name: "HTML", image: "assets/images/tools/html5.svg" },
        { name: "CSS", image: "assets/images/tools/css3.svg" },
        { name: "C", image: "assets/images/tools/c.svg" }
      ]
    },
    { title: "Data Science & Analytics", items: ["Data Cleaning and Preprocessing", "Exploratory Data Analysis (EDA)", "Data Visualization", "Statistical Analysis", "Machine Learning Fundamentals", "Feature Extraction"] },
    {
      title: "Libraries & Frameworks",
      items: [
        { name: "Pandas", image: "assets/images/tools/pandas.svg" },
        { name: "NumPy", image: "assets/images/tools/numpy.svg" }
      ]
    },
    {
      title: "Development Tools",
      items: [
        { name: "Google Colab", image: "assets/images/tools/colab.svg" },
        { name: "Jupyter Notebook", image: "assets/images/tools/jupyter.svg" },
        { name: "Visual Studio Code", image: "assets/images/tools/vscode.svg" },
        { name: "Git", image: "assets/images/tools/git.svg" },
        { name: "GitHub", image: "assets/images/tools/github.svg" }
      ]
    }
  ],
  personalSkills: [
    "การทำงานร่วมกับผู้อื่น", "การคิดวิเคราะห์และแก้ไขปัญหา", "การเรียนรู้ด้วยตนเอง",
    "การปรับตัวและเปิดรับสิ่งใหม่ ๆ", "ความรับผิดชอบต่องานที่ได้รับมอบหมาย", "การบริหารจัดการเวลา"
  ],
  languages: [
    { name: "ภาษาไทย", level: "ดีเยี่ยม" },
    { name: "ภาษาอังกฤษ", level: "B1 · ระดับกลาง" }
  ],

  projects: [
    {
      title: "StayWise", subtitle: "ระบบประเมินการยกเลิกการจองโรงแรม", category: "Machine Learning", icon: "stats-chart-outline",
      description: "พัฒนาเว็บแอปพลิเคชันสำหรับสำรวจข้อมูลการจองและประเมินการยกเลิก ใช้จำนวนวันจองล่วงหน้า จำนวนคืน และสถานะมัดจำเป็นข้อมูลสำหรับโมเดล Decision Tree ในงาน Classification แอปแสดงผลทดสอบโมเดลผ่าน Streamlit โดยคะแนนที่ได้ยังไม่ได้ปรับเทียบเป็นค่าความน่าจะเป็น\n\nเครื่องมือที่ใช้ ได้แก่ Python, Pandas, Scikit-learn และ Streamlit",
      images: [{ src: "assets/images/staywise-cover.png", alt: "ปก StayWise แสดงลำดับจากข้อมูลการจอง ผ่าน Decision Tree ไปสู่การประเมินความเสี่ยง" }],
      evaluation: "หลังลบข้อมูลซ้ำ 12 รายการ เหลือการจอง 1,050 รายการ แบ่งชุดฝึกและชุดทดสอบในสัดส่วน 80 ต่อ 20 โดยคงสัดส่วนการยกเลิกไว้ทั้งสองชุด\n\nในชุดทดสอบ 210 รายการ โมเดลตรวจพบการยกเลิกจริง 31 จาก 50 รายการ (Recall 62%) และแจ้งเตือนผิด 60 รายการ ทำให้มีการยกเลิกจริงประมาณ 1 ใน 3 ของรายการที่โมเดลแจ้งเตือน (Precision 34%)",
      source: { label: "ดูโค้ดและผลทดสอบบน GitHub", url: "https://github.com/phurinatNT/StayWiseProject" },
      link: { label: "ทดลองใช้ StayWise", url: "https://jpjaxiappi8tnzal9hmpdaa.streamlit.app//" }
    },
    {
      title: "InjectSim VR", subtitle: "ระบบจำลองการฝึกฉีดยาผ่านโลกเสมือนจริง", category: "Virtual Reality", icon: "scan-outline",
      images: injectSimPhotos,
      video: { src: "assets/phurinatIO/videos/injectsim-presentation.mp4", poster: injectSimPhotos[3].src, title: "สาธิต InjectSim VR ต่อคณะกรรมการ NSC 2026" },
      description: "ร่วมพัฒนาสื่อจำลองการฝึกฉีดยาด้วยเทคโนโลยี Virtual Reality เพื่อประกอบการเรียนรู้และฝึกทักษะทางคลินิก\n\nร่วมทดสอบระบบและนำเสนอผลงานในการแข่งขัน National Software Contest (NSC 2026) โครงงานผ่านรอบนำเสนอผลงานและได้รับทุนระดับภาคตะวันออกเฉียงเหนือ"
    },
    {
      title: "TravelUD", subtitle: "เว็บไซต์แนะนำสถานที่ท่องเที่ยวจังหวัดอุดรธานี", category: "Web Development", icon: "map-outline",
      images: [portfolioPhoto("Ud.png", "หน้าแรกของเว็บไซต์ TravelUD แนะนำสถานที่ท่องเที่ยวจังหวัดอุดรธานี")],
      link: { label: "เปิดเว็บไซต์ TravelUD", url: "https://hosting.udru.ac.th/~cs67040249104/project/pages/index.php" },
      description: "พัฒนาเว็บไซต์รวบรวมข้อมูลและแนะนำสถานที่ท่องเที่ยวในจังหวัดอุดรธานี พร้อมพัฒนาระบบเข้าสู่ระบบสำหรับผู้ใช้งานเพื่อเข้าถึงเนื้อหาภายในเว็บไซต์"
    },
    {
      title: "SWAPWAI", subtitle: "นำเสนอแนวคิดธุรกิจนวัตกรรม", category: "Startup & Pitching", icon: "briefcase-outline",
      description: "ร่วมเสนอแนวคิดธุรกิจกับทีม SWAPWAI ได้รับรางวัลรองชนะเลิศอันดับ 2 จาก UDRU Startup Pitching และได้รับคัดเลือกเป็น 1 ใน 5 ทีมตัวแทนระดับภูมิภาค จากนั้นร่วมนำเสนอแผนการตลาดในรอบ Regional Pitching ของ Startup Thailand League ณ มหาวิทยาลัยขอนแก่น",
      images: [swapwaiAward, ...regionalPitching]
    }
  ]
};
