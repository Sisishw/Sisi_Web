/* ============================================================
   SIMPLIFIED CHINESE TRANSLATIONS
   ------------------------------------------------------------
   HOW THIS WORKS
   - Keys are the EXACT English text as it appears on the page
     (trimmed of surrounding spaces).
   - Fill in the Chinese on the right-hand side.
   - An empty string ""  ->  keeps the English (nothing breaks).
   - This works for normal page text AND text created by
     JavaScript (project cards, fun facts, etc.) automatically.

   TO ADD A NEW STRING / PARAGRAPH:
   1. Copy the English text from the page (the WHOLE paragraph — every
      sentence that shows as one block of text).
   2. Paste it as the key, then put your Chinese as the value:
          "the full English text here": "中文译文",
   3. Line breaks, indentation, double spaces, and straight vs. curly
      quotes ( ' vs ’ ) are all IGNORED when matching — so you don't
      have to reproduce the page's exact spacing or apostrophes.

   What MUST match: the actual words, punctuation, and letter case.
   A partial sentence will NOT match — it has to be the entire block.
   See the HOME intro paragraph below for a worked example.
   ============================================================ */
window.SITE_I18N = {
  zh: {

    /* ---------- NAVIGATION (all pages) ---------- */
    "Home": "首页",
    "Experience": "经历",
    "Projects": "项目",
    "Education": "教育",
    "Interest": "兴趣",
    "Contact": "联系",

    /* ---------- FOOTER (all pages) ---------- */
    "Designed & Developed by": "设计与开发：",
    "© 2026 All Rights Reserved": "© 2026 版权所有",

    /* ---------- COMMON BUTTONS / LABELS ---------- */
    "← Back": "← 返回",
    "Scroll": "滚动",
    "Scroll to explore": "滚动及探索",
    "View Project": "查看项目",
    "View Portfolio": "查看作品集",
    "Play Now": "立即体验",
    "View Prototype": "查看原型",
    "View Article": "查看文章",
    "View Board": "查看面板",
    "Final Presentation": "最终演示",
    "View Repository": "查看资源库",
    "View Video": "查看视频",
    "View Demo": "查看更多",
    "View Process": "查看过程",
    "Close": "关闭",

    /* ====================================================
       HOME (index.html)
       ==================================================== */
    "Get To Know Sisi Wang": "你好！我是王小鱼:)",
    "Designer · Developer · Creator": "设计 · 开发 · 创作",
    "About": "关于我",
    // Intro copy. NOTE: each key is one FULL paragraph as it appears in
    // the markup, written on one line. Line breaks, extra spaces, and
    // straight vs. curly quotes don't matter — the matcher ignores them.
    "Hi, I'm Sisi, a Computer Science and Design student at Northeastern University. I'm interested in interaction design and how thoughtful digital experiences can shape the way people engage with technology.":
    "你好！欢迎来到我的网站。我是在美国波士顿东北大学的在校大学本科学生，专业是计算机和交互设计。",

    "My work focuses on designing intuitive, user-centered interfaces, with an emphasis on interaction flows, usability, and prototyping. I enjoy bridging design and development to create experiences that are both functional and meaningful.":
    "在探索我的职业道路的过程中我很愿意尝试新鲜事物，学到更多的知识。目前为止我很喜欢交互设计给用户带来的探索感，以及深入学习用户视角下的设计过程。",

    "I'm currently seeking opportunities in UI/UX and interaction design where I can continue to learn, contribute, and grow as a designer.":
    "可以点击主页的其他项目来了解我的经历和更多！",

    /* ====================================================
       EXPERIENCE (pages/experience.html)
       ==================================================== */
    "A PERSONAL JOURNEY": "一段旅程",
    "SCROLL TO EXPLORE MY STORY": "滚动探索我的故事",
    "Past Highlights": "过去高光",
    "keep scrolling": "继续滚动",
    "- Keep Moving Forward -": "- 一直进步！ -",
    "TO BE CONTINUED...": "未完待续……",
    "Professional Experience": "职业经历",
    "Athletics & Arts": "体育与艺术",
    "Community Impact": "社区影响",
    "Creative Leadership": "领导力",
    "Global Perspective": "开拓视野",
    "Resilience": "坚持",
    "IASAS Participant": "IASAS(东南亚校际活动联盟)参与者",
    "Services & Volunteering": "服务与志愿活动",
    "Leadership Experiences": "领导力经历",
    "Multicultural Education": "多元文化教育背景",
    "COVID-19 Influences": "疫情影响",
    "UX & Design Research Co-op": "用户体验设计研究实习",
    "E-commerce Graphic Design Intern": "电商平面设计实习",
    /* ↓ replace each "" with your 中文 ↓ */
    "IASAS": "",
    "Service": "服务",
    "Leadership": "领导力",
    "Multicultural": "多元文化",
    "COVID-19": "新冠病毒影响",
    "Internship": "实习经历",
    "During high school, my IASAS experiences became some of the most transformative moments of my growth. I committed to all three sports seasons—volleyball, tennis, and track and field—representing my school internationally. Through teamwork and perseverance, I contributed to earning two championships and one second-place finish. Beyond athletics, I participated in IASAS Art and served as IASAS Piano Captain, self-learning a classical piece and auditioning for two consecutive years before earning a spot.": 
    "高中时期，IASAS的经历塑造了今天的我，也成为我成长过程中最珍贵的回忆之一。我坚持参与排球、网球和田径三个赛季，代表学校参加国际赛事，并与队友共同获得三次冠军和一次亚军。这些经历不仅培养了我的团队合作能力，也让我学会了坚持与责任。在体育之外，我也积极投入艺术领域，参与 IASAS 艺术展，并担任 IASAS 钢琴组组长。为了实现自己的目标，我自学古典钢琴曲目，连续两年参加选拔，最终成功入选。这段经历让我深刻体会到，只要持续投入与努力，成长终会有所回报。",
    "I actively participated in several service clubs, including Helping Paws for animal welfare, Care for Coral for marine ecosystem protection, and Ecolution for environmental clean-ups across local Thai communities. These service opportunities strengthened my commitment to environmental and social responsibility and deepened my understanding of the impact collective action can have. Volunteering taught me to listen, empathize, and take initiative.": 
    "我积极参与多个服务型社团，包括 Helping Paws、Care for Coral 和 Ecolution（学生组织），参与动物福利、海洋生态保育，以及泰国当地社区的环境清洁行动。这些经历让我更加深刻地认识到环境保护与社会责任的重要性，也让我看见，当一群人为了共同的目标携手合作时，能够创造出真实而积极的改变。志愿服务不仅培养了我的同理心与倾听能力，也让我学会主动发现问题、付诸行动，并以自己的力量为社区带来价值。",
    "My leadership experiences in high school were deeply rooted in my passion for art and cultural connection. As the two-year president of a self-led art club, I organized weekly meetings that fostered creativity, collaboration, and expression among students. I also served as an officer of the school's Arts Council, where I worked to amplify student voices in the arts and promote cross-cultural appreciation through events and exhibitions. One of the most meaningful aspects of my leadership was organizing initiatives to support local students by offering access to a shared art studio and leading art lessons — using creativity as a bridge between different cultures and communities.": 
    "高中时期，我的领导经历始终围绕着对艺术的热爱，以及希望通过艺术连接不同文化与人群的初心展开。作为学生自发成立艺术社团连续两年的社长，我负责组织每周的社团活动，营造鼓励创作、合作与自我表达的环境，让更多同学能够在艺术中找到交流与成长的机会。同时，我也担任学校 Arts Council 的干部，致力于推动校园艺术活动的发展，倾听并传递学生在艺术领域的声音，并通过展览与活动促进不同文化之间的交流与欣赏。对我而言，最有意义的一段领导经历，是策划并组织面向当地学生的艺术公益活动。我与团队共同开放共享艺术工作室，带领艺术课程，希望让更多孩子能够接触艺术、体验创作的乐趣。我相信，艺术不仅是一种表达方式，更是一座跨越文化与社区的桥梁，能够连接不同背景的人们，创造理解、共鸣与归属感。",
    "\"Art has the power to inspire, unite, and uplift.\"": "我始终相信，艺术拥有启发连接与鼓舞人心的力量。",
    "My multicultural education has been shaped by a life lived across borders. Before high school, I lived in China, where I built a strong foundation in language, tradition, and community values. My love for traveling has taken me to nearly 20 different countries, where each journey offered unique learning opportunities. Moving to Thailand for high school introduced me to a truly international environment. Now, continuing my education in the United States, I bring with me a global mindset shaped by these cross-cultural interactions. Diversity is not just something to be appreciated — it's something to be lived, learned from, and woven into the way we connect, create, and grow.": 
    "我的多元文化视野，源于一路以来跨越不同国家与文化的成长经历。高中以前，我一直生活在中国，在那里建立了扎实的语言基础，也深受传统文化与社区价值观的影响。对世界的好奇心让我走访了近二十个国家，每一次旅行都带来了不同的体验，也让我学会从多元的角度理解人与文化。高中来到泰国后，我进入了一个真正国际化的学习环境，与来自世界各地的同学共同学习、交流与成长。如今，我在美国继续求学，这些跨文化经历也逐渐塑造了我的全球视野，让我能够以更加开放、包容的心态面对不同的人与事。对我而言，多元文化不仅值得欣赏，更值得亲身体验、不断学习，并融入人与人之间的交流、创作与成长之中。我相信，正是这些不同的文化背景与经历，让我们拥有更丰富的视角，也赋予设计、艺术与生活更多的可能性。",
    "The COVID-19 pandemic had a significant impact on my educational journey. In 2019, just as my family had decided to send me to Thailand for high school, the world was abruptly changed by the outbreak. Instead of physically moving, I spent my first academic year attending virtual school from home, adapting to a new curriculum, language, and culture entirely online. The experience was isolating and filled with challenges — from navigating time zone differences to trying to form connections with teachers and classmates I had never met in person. When I finally arrived in Thailand, I had to adjust quickly to a brand-new environment. This experience taught me resilience, adaptability, and the importance of staying open-minded in unfamiliar situations.": 
    "新冠疫情为我的求学之路带来了意想不到的转折。2019 年，当家人决定送我前往泰国就读高中时，突如其来的疫情改变了一切。原本计划中的海外生活被迫按下暂停键，我的高中第一年只能留在家中，通过线上课程开始新的学习旅程。面对全新的课程体系、语言环境和文化背景，我需要隔着屏幕适应一切。从时差带来的作息调整，到与素未谋面的老师和同学建立联系，这段经历充满了挑战，也让我时常感到孤独。然而，当我终于来到泰国，真正走进校园时，我又必须迅速适应一个陌生而崭新的生活环境。这段特殊的经历让我学会了如何在不确定中保持前进，在变化中不断适应。我开始明白，成长往往发生在舒适圈之外，而开放的心态、坚韧的意志与不断学习的能力，正是帮助我跨越文化与环境、迎接每一次新挑战的重要力量。",
    "Center for Design at Northeastern University, MA — Spring 2026": "美国马萨诸塞州｜东北大学设计中心交替实习（Co-op）｜2026 年春季",
    "My co-op experience at the Center for Design has been a formative opportunity to engage with design beyond the classroom, allowing me to understand how research, operations, and communication intersect within a real-world, interdisciplinary environment. In my role, I contributed to a wide range of responsibilities—from administrative work managing the physical design center space to supporting the planning and execution of large-scale hybrid events. Handling day-to-day operations, coordinating logistics, and maintaining an organized, accessible environment for students, researchers, and visitors gave me a deeper appreciation for the often-invisible systems that enable design work to happen effectively.": 
    "在东北大学设计中心（Center for Design）的 Co-op 经历，是我第一次真正走出课堂，将设计融入真实工作环境的重要成长阶段。这段经历让我认识到，设计不仅仅是视觉表达或产品开发，更是研究、运营与沟通相互协作的过程。在设计中心，我参与了多项日常运营工作，从管理设计中心的实体空间，到协助策划与执行大型线上线下混合活动，承担了不同类型的职责。无论是协调活动流程、安排场地与资源，还是维护设计中心整洁、高效且开放的学习环境，我都需要与不同团队密切合作，确保学生、研究人员及访客能够顺利使用空间与各项资源。这些看似幕后的工作，让我更加深刻地理解到，一个优秀的设计环境不仅依赖于创意本身，更建立在完善的运营机制、清晰的沟通方式，以及无数细节的共同支撑之上。也正是这些经历，让我开始从更全面的角度理解设计如何真正服务于人，并在现实世界中发挥影响力。",
    "At the same time, I was involved in event planning and program coordination, collaborating with directors and communications teams to support workshops, conversations, and public-facing initiatives. This included scheduling, stakeholder communication, and ensuring both digital platforms and in-person experiences ran smoothly. Through this process, I developed stronger organizational and cross-functional collaboration skills, learning how to adapt quickly in dynamic situations while maintaining attention to detail.": 
    "与此同时，我也参与了设计中心活动的策划与项目协调工作，与中心负责人及传播团队紧密合作，共同支持工作坊、主题分享、公开讲座等多项面向校内外的活动。我的工作内容涵盖活动排程、跨团队沟通、参与者协调，以及协助维护线上平台与线下现场的整体运行，确保每一场活动都能够顺利进行，并为参与者带来良好的体验。在这一过程中，我不断提升了项目管理与跨部门协作能力，也学会了如何在节奏快速、充满变化的工作环境中保持灵活应变，同时始终关注细节、确保执行品质。这段经历让我更加体会到，优秀的设计不仅需要创意，更需要高效的组织、清晰的沟通，以及团队之间的默契合作。",
    "A particularly impactful aspect of my co-op was engaging in design research and analysis. I supported the organization of research repositories and archives, helping structure information in a way that improves accessibility and usability for future projects. Additionally, I had the opportunity to synthesize interdisciplinary discussions into a published Medium article, translating complex ideas into a clear and compelling narrative. This experience challenged me to think critically about how research insights are communicated and reinforced the importance of storytelling in design.": 
    "对我而言，这段 Co-op 经历中最具启发性的部分之一，是参与设计研究与内容分析相关的工作。我协助整理设计研究资料库与档案，构建更有条理的信息架构，使研究成果能够更容易被查找、理解，并为未来的项目提供支持。这让我意识到，设计研究不仅在于产生新的知识，更在于如何有效地组织、保存与传递这些知识，让它们持续创造价值。此外，我也参与整理跨学科讨论内容，并将研究成果整合、撰写成一篇发表于 Medium 的文章。我尝试将复杂的观点转化为清晰且具有吸引力的叙事，让更多不同背景的读者都能够理解其中的价值。这段经历让我开始更加深入地思考，设计研究的影响力不仅来自研究本身，更来自于如何将研究成果有效地传达给他人。我也因此更加相信，优秀的设计离不开清晰的沟通，而故事其故事正是连接研究、设计与使用者之间最重要的桥梁之一。",
    "Balancing these responsibilities alongside my academic coursework also pushed me to grow in time management and self-direction. I learned how to prioritize tasks, navigate ambiguity, and take initiative in both independent and collaborative settings. Overall, this co-op has not only strengthened my practical skills in design research, communication, and operations, but has also shaped my perspective on how thoughtful systems and collaboration can support impactful, human-centered design. It has solidified my interest in pursuing work that integrates design, technology, and research in meaningful ways.": 
    "在承担这些职责的同时，我也需要平衡学业课程，这让我在时间管理与自我驱动方面得到了显著提升。我逐渐学会如何合理规划任务优先级，在不确定性中做出判断，并在独立工作与团队协作之间灵活切换。总体而言，这段 Co-op 经历不仅提升了我在设计研究、沟通表达与运营支持方面的实践能力，也让我重新理解了“系统”的意义——即通过有序的结构与高效的协作，让复杂的设计工作能够更顺畅地运转，并最终服务于人。这段经历也进一步坚定了我对未来方向的兴趣：希望在设计、技术与研究交叉的领域中持续探索，参与能够产生真实影响力的人本设计实践。",
    "UBTech Robotics, Shenzhen, China — Summer 2025": "优必选（知行lab）｜深圳，中国 ｜ 暑期实习2025",
    "During my freshman summer, I had the opportunity to intern at UBTech in Shenzhen as an e-commerce graphic designer. This was my first internship experience, and it became a transformative step in my journey as a designer and aspiring technologist. I worked on creating visual content for online marketing, primarily using Adobe Photoshop and Illustrator, while also experimenting with AI tools to improve design quality and efficiency.": 
    "在大一暑假，我有幸前往深圳优必选实习，担任电商平面设计师。这是我第一次正式的实习经历，也成为我设计成长道路上的一个重要转折点。在实习期间，我主要负责为线上电商平台制作视觉内容，使用 Adobe Photoshop 与 Illustrator 进行设计输出，同时也尝试引入 AI 工具来辅助设计流程，从而提升设计质量与效率。这段经历让我第一次真正进入商业设计的工作环境，理解设计如何在实际业务中服务于用户与品牌需求，也让我开始思考如何在创意表达与效率之间找到平衡。",
    "Being new to a professional environment pushed me to adapt quickly, absorb knowledge from experienced colleagues, and take responsibility for my work. I discovered that I'm a fast learner and highly motivated when given challenges — I constantly sought feedback and used it to improve, growing noticeably throughout the internship.": 
    "初入职场环境时，我需要迅速适应全新的工作节奏与专业要求，并从经验丰富的同事身上不断学习。我逐渐意识到自己在面对挑战时具备较强的学习能力与内在驱动力，也能够保持高度投入去完成任务。在整个实习过程中，我持续主动寻求反馈，并将其快速应用到后续的设计优化中，使自己的能力在实践中不断提升。这段经历不仅让我在专业技能上获得成长，也让我更加理解了“快速学习”与“主动适应”在真实工作环境中的重要性。",
    "As a Computer Science major with a concentration in Interactive Design, I'm especially drawn to UI/UX design and Human-Computer Interaction (HCI). I hope to continue exploring roles that focus on creating meaningful and intuitive experiences between people and technology. My time at UBTech gave me not only practical skills, but also the confidence and curiosity to keep pushing forward.": 
    "作为计算机科学专业主修交互设计方向的学生，我对用户体验设计以及人机交互（HCI）尤为感兴趣。我希望未来能够继续探索以用户为中心的设计岗位，专注于打造人与技术之间更有意义、更直观的交互体验。在优必选的这段实习经历不仅让我获得了扎实的实践技能，也让我在面对未知挑战时更加自信与主动，并进一步激发了我持续探索与成长的好奇心与动力。",

    /* ====================================================
       PROJECTS (pages/projects.html)
       ==================================================== */
    "Featured Work": "精选作品",
    "Work Portfolio Overview": "作品集概览",
    "MUDLE: Music Wordle Game": "MUDLE：音乐猜名网站游戏",
    "LLC Website Redesign": "LLC 网站改版设计",
    "Design Resource Repository": "设计资源库网站设计",
    "Team of 5": "团队作品",
    "Team of 2": "团队作品",
    "Learning Through": "在探索中",
    "Process": "学习与成长",
    "Click any project to explore it.": "点击任意项目进行探索。（所有延伸网站将会是由英文表达）",

    "Building things that matter.": "创造有意义的作品",
    "From concept to creation.": "从概念到创作",
    "Interactive & Thoughtful": "交互 & 思考",
    "Data Visualization" : "数据可视化",
    "Curious minds build curious things." : "以好奇之心，创造好奇之物",
    /* page text */
    "01 — Personal & Collaborative": "01 - 个人&团队",
    "Beyond the": "在",
    "Classroom": "教室之外",
    "Self-initiated explorations and team-built products — driven by curiosity and shared passion.": 
    "自主探索，团队共创；始于好奇，源于热爱。",
    "◆ Featured Work": "精选作品",
    "Figma": "Figma",
    "Before diving into the bigger projects below, take a look at this Figma overview — a collection of design work I've done, from final deliverables to process notes and iterations. It's a glimpse into how I think and work, before getting into the full detail.": 
    "在浏览完整项目之前，欢迎先看看这份 Figma 总览。这里收录了我的作品过程记录以及最终成品。是一些下面更大的作品之外的小型项目，更多的是“我做了什么”以及最终的成果。",
    "UI/UX": "用户界面/用户体验设计",
    "Interaction Design": "交互设计",
    "Prototyping": "原型设计",
    "MUDLE": "MUDLE",
    "An 8-week collaborative web game — players guess songs from short audio previews. I designed the UI and built the hangman-style visual guess tracker, powered by the Spotify API.": 
    "这是一个为期八周的团队协作网页游戏，是大一课外的一个团队项目。玩家通过试听歌曲片段进行猜歌挑战，我负责 UI 设计和部分的网站开发，并开发了基于 Spotify API 的可视化猜测进度系统。",
    "React": "React",
    "Spotify API": "",
    "Database": "数据库",
    "Collaborated in a team of two to redesign the website structure and layout for an LLC, focusing on improving information architecture, navigation flow, and overall UX. Developed wireframes and high-fidelity prototypes in Figma to reorganize content hierarchy and clarify user journeys.": 
    "与一位团队成员合作，为LLC公司重新设计官方网站的结构与页面布局，重点优化信息架构、导航流程及整体用户体验。使用 Figma 完成线框图与高保真原型设计，重新梳理内容层级，优化用户浏览路径，使网站的信息组织更加清晰、易于理解，并提升整体使用体验。",
    "UX Design": "用户体验设计",
    "Wireframing": "线框图绘制",
    "Information Architecture": "信息架构",
    "Spring 2026 Co-op": "2026春季实习",
    "Medium": "Medium文章发布平台",
    "Disability": "失能",
    "Fashion": "时尚",
    "Adaptive Clothing for Every Body": "面向每一种身体的包容性服装设计",
    "Disability x Fashion: Adaptive Clothing for Every Body": "失能x时尚：面向每一种身体的包容性服装设计文章",
    "Explored adaptive fashion through an inclusive design lens as part of my co-op at the Northeastern University Center for Design, writing a Medium article to synthesize an interdisciplinary conversation series on design research, co-design, and accessibility in fashion systems.":
    "作为东北大学设计中心（Center for Design）Co-op 项目的一部分，我从包容性设计（Inclusive Design）的视角探索适应性服装（Adaptive Fashion），并撰写了一篇发表于 Medium 的文章，整合设计研究、共同设计（Co-design）以及时尚系统无障碍设计等跨学科对话系列的核心观点。通过梳理与总结不同领域的研究成果，我将复杂的讨论转化为清晰且易于理解的叙事，进一步思考设计如何回应不同使用者的需求，并推动更加公平、包容的时尚体验。",
    "Medium Article": "Medium文章发布平台",
    "Accessibility": "无障碍",
    "Disability & Design": "失能&时尚",
    "Inclusive Fashion": "包容性时尚",
    "Algorithm": "算法",
    "Aging": "老龄化",
    "Designing for Older Adults": "面向老年群体的设计",
    "Algorithmic Literacy & Design for Older Adults": "算法素养与老年群体：设计如何帮助人们理解算法时代文章",
    "Written as part of my co-op at the Center for Design, this article synthesizes insights from a conversation on algorithmic literacy and its implications for older adults — exploring how designers can create more accessible, transparent, and empowering digital experiences for this often-overlooked group.": 
    "这篇文章整理并归纳了一场关于算法素养及其对老年群体影响的跨学科讨论。文章围绕设计如何帮助老年用户更好地理解算法系统展开，探讨了如何通过更具可及性、透明性与赋能性的数字体验，让这一长期被忽视的群体能够更自信、更安心地使用数字技术。这篇文章不仅是对研究内容的总结，也反映了我对包容性设计与人本设计的思考——设计不仅应满足功能需求，更应帮助不同背景与能力的人平等地理解、参与并受益于技术的发展。",
    "Algorithmic Literacy": "算法素养",
    "Older Adults": "老年群体",
    "Inclusive Design": "包容性设计",
    "Competitor Analysis": "竞品分析",
    "Competitor Analysis: Center for Design": "东北大学设计中心竞品分析",
    "Conducted a competitor analysis for the Center for Design, evaluating peer institutions across three key dimensions: academic programs, design research areas, and event types/topics. Mapped findings in Miro and synthesized them into a final presentation with actionable recommendations to strengthen the Center's programming and strategic positioning.":
    "针对东北大学设计中心（Center for Design）开展竞品分析，围绕学术项目、设计研究方向以及活动类型与主题三个核心维度，对多所同类机构进行系统性调研与比较。利用 Miro 梳理研究结果并建立分析框架，最终将洞察整合为一份研究汇报，提出具有实践价值的优化建议，为设计中心未来的项目规划、活动策划及整体战略定位提供参考。",
    "Miro": "Miro网站",
    "Google Slides": "谷歌幻灯片",
    "Design Research": "设计研究",
    "Strategy": "策略",
    "Redesigned and developed a digital resource repository at the Center for Design, focusing on accessibility, usability, and knowledge discovery. Structured and categorized content — tools, publications, and case studies — into clear subjects to support intuitive navigation across an open, meta-design platform.": 
    "数字资源库的重新设计与建设，重点提升平台的可及性（Accessibility）、易用性（Usability）以及知识发现（Knowledge Discovery）体验。通过重新梳理并分类工具资源、学术出版物与案例研究等内容，构建清晰的信息架构与主题体系，帮助使用者更直观地浏览、检索与获取知识，进一步支持开放式元设计（Meta-design）平台的学习与研究。",
    "Notion": "Notion平台",
    "Knowledge Design": "知识设计",
    "UX Research": "用户体验设计",

    "02 — Course Work": "02 — 课程项目",

    /* course project cards (rendered by JavaScript) */
    "Typographic System": "排版设计系统课程",
    "Prototyping with Code": "代码原型设计课程",
    "Designing Interactive Experiences": "交互设计体验课程",
    "Lyric Video": "歌词动画视频",
    "Visual Representation Drawings": "视觉化表达练习课程",
    "Library Notification App": "图书馆提醒应用",
    "Fall 2025": "2025年秋季",
    "Spring 2024": "2024年春季",
    "2023": "2023年（高中时期）",
    "Explored grid-based typographic layouts and hierarchies through systematic design — understanding how type guides attention, creates rhythm, and communicates mood.": 
    "通过系统化的设计探索网格（Grid）在字体排版中的应用，研究版式结构、信息层级与视觉秩序之间的关系。深入理解字体如何引导阅读视线、营造视觉节奏，并通过不同的排版方式传达情绪、氛围与信息，使设计兼具清晰性与表现力。",
    "Bridging design and development through hands-on coding prototypes and interactive experiments. Using the browser itself as a design tool.": 
    "通过代码原型与交互实验，在设计与开发之间建立联系。将浏览器本身作为设计工具，在实践中探索交互、视觉表现与技术实现之间的关系，并不断验证、迭代设计想法。",
    "A deep dive into crafting engaging digital experiences from concept to code — exploring what makes a digital moment feel alive and worth returning to.": 
    "从概念构思到代码实现，深入探索数字体验的设计与构建过程，思考如何创造富有吸引力、充满生命力且令人愿意反复体验的交互。通过不断实践与迭代，探索设计、技术与用户体验之间的平衡，让每一次数字互动都更具意义与感染力。",
    "Created a lyric video focused on conveying emotional depth through visual storytelling. My first experience with Adobe After Effects — learning motion design from scratch.": 
    "创作了一支以视觉叙事传递情感的歌词动画，通过画面、动态与文字的结合，探索如何营造具有感染力的观看体验。这也是我第一次接触 Adobe After Effects，从零开始学习动态图形设计，并在实践中掌握关键帧动画、节奏控制与视觉表现，将音乐情绪转化为富有层次与故事感的动态影像。",
    "Explored compelling visual compositions using a limited set of tools — focusing on fundamental design building blocks like shape, contrast, balance, and texture.":
    "通过有限的设计工具与视觉元素，探索具有表现力与吸引力的视觉构图。项目聚焦于形状、对比、平衡、纹理等基础设计要素，研究它们如何相互作用并构建清晰的视觉层级与整体节奏。在不断的实验与迭代过程中，我进一步理解了设计基础原则，并学习如何利用简单的元素创造丰富而有力的视觉表达。",
    "Collaborated with the school library to build an automatic email notification system reminding students to return borrowed books on time.": 
    "与学校图书馆合作，开发自动邮件提醒系统，在借阅图书到期前向学生发送通知，帮助其及时归还图书。该系统优化了图书馆借阅提醒流程，提升了信息传达效率，也改善了学生的借阅管理体验。",
    "Typography": "排版设计",
    "Grid Systems": "网格系统",
    "Visual Hierarchy": "视觉层级",
    "HTML/CSS": "",
    "JavaScript": "",
    "User Research": "用户研究",
    "After Effects": "AE",
    "Motion Design": "动态设计",
    "Storytelling": "叙事",
    "Visual Design": "视觉设计",
    "Composition": "构图",
    "Drawing": "绘画",
    "App Development": "软件开发",
    "Automation": "自动化",

    /* ====================================================
       EDUCATION (pages/education.html)
       ==================================================== */
    "My Education journey": "求学之旅",
    "Where have I been learning?": "我的学习足迹",
    "AIDI Beijing": "北京爱迪学校",
    "International School Bangkok": "泰国曼谷国际学校",
    "Northeastern University": "美国波士顿东北大学",
    /* ↓ replace each "" with your 中文 ↓ */
    "I spent four enriching years (fifth grade - eighth grade) at AIDI school, where I not only focused on academics but also built personal interests and skills. I had the unique opportunity to study abroad at different countries, which broadened my horizons and gave me a global perspective. During my time at AIDI, I explored the world of Peking Opera, learning and performing this traditional art form. One of my proudest moments was performing at a national theater to raise money for a charitable cause, combining my passion for performance with giving back to the community.": 
    "我在爱迪学校度过了充实而丰富的四年（五年级至八年级）。在这一阶段，我不仅专注于学术学习，也积极发展个人兴趣与技能，并通过多次在不同国家的海外学习经历拓宽了视野，逐渐形成了更具全球化的思维方式。在此期间，我接触并深入学习了京剧这一传统艺术形式，并参与相关表演。其中最令我自豪的经历之一，是在国家大剧院的舞台上参与演出，为慈善项目筹款，将表演艺术与公益结合，用自己的方式回馈社会。这段经历让我在文化学习、艺术表达与社会责任之间建立了更深的连接。",
    "My time at ISB was transformative, marked by both challenges and growth. Moving to a new country and adapting to a completely different language environment during the COVID-19 pandemic was initially daunting, but it pushed me to become more resilient and resourceful. I developed my personal interests further, joining various activities both inside and outside of school, including being part of different school teams and becoming a member of IASAS. I also took on leadership roles, leading the art club and serving on school councils, where I was able to contribute and help guide initiatives. Additionally, I dedicated time to service work, assisting local students and giving back to the community, which was deeply rewarding and helped me develop a stronger sense of social responsibility.": 
    "我在ISB的时光是一次充满转变与成长的经历。由于COVID-19疫情期间搬到一个新的国家，并适应完全不同的语言环境，这一过程起初充满挑战，但也促使我变得更加坚韧与具备适应能力。"
    
    + "在此期间，我不断拓展个人兴趣，积极参与校内外的各类活动，包括多个学校运动队，并成为IASAS成员之一。同时，我也承担了领导角色，担任艺术社团负责人并参与学生会工作，在其中协助策划并推动各类校园项目。"

    + "此外，我投入大量时间参与社区服务工作，支持当地学生并回馈社区。这些经历不仅让我收获了成长与满足感，也让我逐渐建立起更强的社会责任意识与对他人需求的理解。",

    "2024 — 2028 (expected)": "2024 - 2028(预期）",
    "As I embark on the next four years at Northeastern University, I am excited to immerse myself in the dynamic intersection of computer science and design. I look forward to gaining a deeper understanding of both fields, expanding my technical skills, and honing my design abilities to create innovative solutions that blend functionality with creativity. I am eager to collaborate with like-minded individuals, engage in hands-on experiences through co-ops, and participate in design and tech-related projects that challenge my thinking and push me to grow. Above all, I'm excited to take full advantage of the opportunities to contribute to the university community and further develop as both a leader and a creator.": 
    "在即将开启的东北大学四年学习旅程中，我对深入探索计算机科学与设计的交叉领域充满期待。我希望在系统学习两门学科的同时，不断提升技术能力与设计思维，创造兼具功能性与创造力的创新解决方案。"

   + "我也期待与志同道合的同学合作，通过 co-op 实践、设计与科技相关项目等真实场景挑战自我，在不断解决问题的过程中拓展思维边界并实现成长。"   

   + "最重要的是，我希望充分利用大学提供的各种机会，积极参与校园社区建设，在实践中不断发展自己，成长为更具领导力与创造力的设计与技术实践者。",

    /* ====================================================
       INTEREST (pages/interest.html)
       ==================================================== */
    "BEYOND THE SCREEN": "学业之外",
    "SCUBA DIVING": "水肺潜水",
    "ART & DRAWING": "艺术与绘画",
    "TENNIS": "网球",
    "VOLLEYBALL": "排球",
    "TRACK & FIELD": "田径",
    "PEKING OPERA": "京剧",
    "CALLIGRAPHY": "书法",
    "CROCHET": "钩针编织",
    "PIANO": "钢琴",
    /* ↓ replace each "" with your 中文 ↓ */
    "passions · 1 person": "个爱好 · 1个我",
    "Beneath": "海面",
    "the Surface": "之下",
    "I'm an advanced certified scuba diver with a deep passion for the ocean and the natural environment. Being underwater feels like entering a whole new world, and I love exploring marine life up close. Scuba diving perfectly combines my love for outdoor sports and adventure, allowing me to stay active while connecting with nature in one of its most awe-inspiring forms.": 
    "我是一名高级认证的潜水员，对海洋与自然环境有着深厚的热爱。潜入水下的感觉仿佛进入了一个全新的世界，让我能够近距离探索丰富的海洋生物与生态系统。潜水这项运动将我的户外运动兴趣与探索精神完美结合，使我能够在保持活跃与挑战自我的同时，与自然建立更直接、更沉浸式的连接，体验大自然最令人敬畏的一面。",
    "Stories": "笔触中",
    "in Strokes": "的故事",
    "I've grown extremely passionate about expressing myself through art. In high school, I was part of the school art team and had the opportunity to exhibit my work internationally. Some of my drawings have even received awards, which has been incredibly motivating and affirming. Art has become one of my favorite ways to explore creativity and tell stories visually.": 
    "我对通过艺术进行自我表达逐渐产生了浓厚的兴趣。在高中阶段，我曾加入学校艺术团队，并有机会将自己的作品在国际平台上展出。其中一些绘画作品也曾获得奖项，这些经历给予了我极大的鼓励与肯定。艺术成为我探索创造力与表达想法的重要方式之一。我喜欢通过视觉语言讲述故事，在构图、色彩与情绪之间不断尝试与表达，让作品成为连接内在感受与外部世界的媒介。",
    "Court": "赛场上",
    "Champion": "的冠军",
    "I started learning tennis when I first entered high school and quickly fell in love with the sport. Through consistent practice and dedication, I worked my way up to become a varsity tennis player by the end of high school. One of my proudest moments was leading our team to win the championship (the first time in 14 years) marking a memorable highlight in my athletic journey.": 
    "我在高中开始接触网球，并很快对这项运动产生了浓厚的兴趣。通过持续的训练与投入，我逐渐从零基础成长为校队正式队员，并在高三时进入校队阵容。我最自豪的时刻之一，是带领球队赢得阔别14年的冠军。这不仅是团队努力的成果，也成为我体育生涯中一个非常重要且难忘的里程碑，让我深刻体会到坚持、协作与信念的力量。",
    "Team": "团队",
    "Spirit": "精神",
    "I started playing volleyball in 9th grade, teaching myself the basics out of pure interest and determination. Over time, my skills improved, and I earned a spot on my high school's varsity team, where we proudly finished second in a major tournament. Even now in college, I continue to play volleyball for fun through intramural games — it's a sport I genuinely enjoy and a great way to stay active and connected with others.": 
    "我在九年级时开始接触排球，出于兴趣与坚持自学了基本技术，并在不断练习中逐渐提升水平，最终进入高中校队，成为校队成员之一。在高中比赛中，我们团队在一项重要赛事中获得了第二名的成绩。即使进入大学后，我仍然通过校内的 intramural 联赛继续打排球。这项运动不仅是我保持活跃的方式，也让我能够持续享受团队合作的乐趣，并在与他人的互动中保持连接。",
    "Natural": "自然",
    "Talent": "天赋",
    "Track and field is the sport where I discovered my natural talent. Without any formal training, I was selected for my high school team and quickly made my mark by earning first place for two consecutive years. As I continued to develop my technique and strength, I became one of the top five throwers throughout the tournament circuit — an experience that not only boosted my confidence but also deepened my passion for athletics.": 
    "田径是我最早发现自己潜在能力的运动项目。在没有接受系统训练的情况下，我被选入校田径队，并迅速在比赛中崭露头角，连续两年获得第一名的成绩。随着训练的深入，我不断提升自己的技术与力量水平，并逐渐成长为赛事体系中排名前五的投掷选手之一。这段经历不仅显著提升了我的自信心，也让我更加坚定了对体育与竞技精神的热爱。",
    "Cultural": "文化",
    "Roots": "之根",
    "I've been learning Peking Opera since first grade, and it has become a meaningful part of how I connect with and represent my culture. Over the years, I've had the honor of performing abroad and on prestigious stages like the National Theatre. During high school, I continued to share this traditional art form by performing at international events, proudly representing my cultural roots and introducing others to the beauty and history of Peking Opera.": 
    "我在小学一年级开始学习京剧，这段经历逐渐成为我连接与表达文化认同的重要方式。多年来，我有幸在海外以及国家大剧院等重要舞台进行演出，在不同文化环境中展示这一传统艺术形式。在高中阶段，我继续通过参与国际活动进行表演，代表自己的文化背景，将京剧的美感与历史传递给更多观众。这段经历让我在文化传承与跨文化交流之间建立了更深的理解，也让我更加珍视自身文化根源的意义。",
    "Ink &": "笔墨",
    "Heritage": "传承",
    "Chinese calligraphy has been another meaningful way for me to express and share my culture. I began learning it in first grade and later earned certification. In high school, I actively supported the Chinese Culture Club, especially during Lunar New Year celebrations, by showcasing calligraphy to help spread cultural awareness. Through these experiences, I've been able to connect with both my heritage and the local community, using art to build cultural understanding and appreciation.": 
    "书法是我表达与传播文化的重要方式之一。我从小学一年级开始学习书法，并在之后获得相关认证。在高中阶段，我积极参与中文文化社团的活动，尤其是在春节等传统节日中，通过书法展示与现场互动，帮助传播中华文化的魅力。这些经历让我能够以艺术为媒介连接自己的文化根源与更广泛的社区，在交流与展示中增进不同文化之间的理解与欣赏。",
    "Quiet": "静默",
    "Creativity": "的创造",
    "Crochet is a light but meaningful hobby I discovered during my last year of high school. I taught myself everything through curiosity and trial and error, picking it up during my free time as a way to unwind. It quickly became more than just a pastime — crocheting helps me calm my mind, stay focused, and find moments of peace in busy days. It's a simple yet deeply personal form of self-care and creativity.": 
    "钩针编织是我在高中最后一年发现的一项轻松却意义深远的爱好。我通过好奇心与不断尝试自学了全部基础，并在空闲时间进行练习，将其作为一种放松方式。随着时间推移，这项活动逐渐超越了单纯的兴趣爱好，成为帮助我平复情绪、集中注意力的重要方式。在忙碌的日常中，钩针编织让我找到片刻的安静与专注，也成为一种简单却深度的自我疗愈与创造性表达。",
    "Keys to": "链接",
    "Connection": "之钥",
    "I've been learning the piano since I was five, and although I had performance experiences before high school, I eventually took a break from playing. However, my passion reignited once I entered high school. I challenged myself by self-learning difficult classical piano pieces and auditioned for the school's music team. After two years of perseverance, I finally earned a spot in my senior year — representing my school and connecting with musicians from other schools in different countries, deepening my love for music and performance.": 
    "我从五岁开始学习钢琴，在高中之前已有一定的演出经历，但后来曾一度中断练习。然而进入高中后，我对音乐的热情再次被唤醒，并重新投入到钢琴学习中。我通过自学挑战高难度的古典钢琴曲，并多次参加学校音乐团队的试音。在两年的持续坚持后，我终于在高三成功加入校音乐团队，代表学校参与演出，并在与来自不同国家学校的音乐同伴交流与合作中，进一步加深了我对音乐与舞台表演的热爱。",

    /* ====================================================
       CONTACT (pages/contact.html)
       ==================================================== */
    "Let's Connect": "欢迎交流^^",
    "Reach Out": "联系方式",
    "Contact Information": "信息",
    "Email": "邮箱",
    "LinkedIn": "领英",
    "View LinkedIn": "查看领英",
    "Resume": "简历",
    "View Resume": "查看简历",
    "Location": "位置",
    "Boston, MA": "美国马萨诸塞州 波士顿",
    "Get in Touch": "期待与你交流",
    "Build Your Message": "构建你的留言",
    "Drag or click topics, then compose": "拖动或点击主题，然后撰写",
    "Topics": "主题",
    "Compose": "撰写",
    "Job Opportunity": "工作机会",
    "Freelance Project": "项目",
    "Collaboration": "合作",
    "Portfolio Feedback": "作品集反馈",
    "Networking": "人脉拓展",
    "Coffee Chat": "闲聊",
    "Just Saying Hi": "打个招呼",
    "Other": "其他",
    "Send Message": "发送消息",
    "Fun Facts About Sisi": "关于sisi的趣事",
    "Roll for a fun fact": "摇个趣事",
    "Roll": "摇",
    "Hit roll to discover something about Sisi": "点击摇一摇，发现关于 Sisi 的趣事",
    /* fun facts & form messages (rendered by JavaScript) */
    "What brings you here today?":"是什么把你带到了这里?",
    "Looking for a designer?":"正在寻找设计师？",
    "Let's start a conversation.":"让我们聊聊",
    "Why are you reaching out today?":"是什么让你今天联系我？",
    "Let's keep in touch.":"保持联系",
    "Got a project in mind?":"有项目想法吗？",
    "Let's create something together.":"一起做点有意义的东西吧",
    "Ready to collaborate?":"准备好合作了吗？",

    "Sisi was the tallest girl in high school.": "我是高中里个子最高的女生",
    "She can't stop eating instant noodles.": "我特爱吃方便面",
    "Her biggest talent is being athletic.": "我最大的天赋就是运动天赋（因为个子高TT)",
    "She can watch K/C drama for the entire day non-stop.": "我可以一整天特别专注的看电视剧，尤其是韩剧和国产",
    "Sisi loves snacks.": "我巨爱吃零食",
    "She can be 200% extroverted in front of her friends, but 200% introverted in front of strangers.": "在认识的人面前是社牛，在陌生人面前是社恐",
    "Sisi learns everything fast.": "我学习能力很强，学东西都很快",
    "Sisi's everyday breakfast is a cup of coffee.": "我的每日早餐是一杯咖啡",
    "Sisi is a Computer Science and Design student at Northeastern University.": "我在美国东北大学就读计算机和设计",
    "Sisi has been to 20+ countries so far.": "目前为止已经旅游了20+个国家",
    "Sending...": "发送中...",
    "Sent. I will get back to you soon.": "已发送！看到后联系",
    "Failed to send. Please try again.": "发送失败，请重试",
    "Network error. Please try again.": "网络问题，请重试",
    "Please enter your name and email.": "请输入你的名字和邮箱地址",
    "Please enter a valid email.": "请输入有效的邮箱地址",
    "Please select a topic or add a message.": "请选择一个标题或者写一段信息",
    // Placeholders (input fields) are handled too — fill in:
    "Your Name": "姓名",
    "Your Email": "邮箱",
    "Tell me more...": "你好很高兴认识你……",
    "Drop topics here...": "将主题拖到这里……",

  }
};
