document.addEventListener('DOMContentLoaded', () => {

    // --- 1. THEME TOGGLE FUNCTIONALITY (Dark/Light Mode) ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    // Check localStorage for saved theme preference
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
    } else {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
    }

    themeToggleBtn.addEventListener('click', () => {
        if (body.classList.contains('dark-theme')) {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            localStorage.setItem('theme', 'light');
        } else {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark');
        }
    });

    // --- 2. MOBILE DRAWER NAVIGATION MENU ---
    const mobileMenuTrigger = document.getElementById('mobile-menu-trigger');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const closeDrawerBtn = document.getElementById('close-drawer-btn');
    const drawerLinks = document.querySelectorAll('.drawer-link');

    function openDrawer() {
        mobileDrawer.classList.add('open');
    }

    function closeDrawer() {
        mobileDrawer.classList.remove('open');
    }

    mobileMenuTrigger.addEventListener('click', openDrawer);
    closeDrawerBtn.addEventListener('click', closeDrawer);
    drawerLinks.forEach(link => link.addEventListener('click', closeDrawer));


    // --- 3. ACTIVE MENU ITEM ON SCROLL (Scroll Spy) ---
    const sections = document.querySelectorAll('.scroll-spy-section');
    const navLinks = document.querySelectorAll('.desktop-menu .nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.pageYOffset + 150; // Offset for fixed navbar

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });


    // --- 4. SCROLL TO TOP BUTTON ---
    const scrollToTopBtn = document.getElementById('scroll-to-top-btn');

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });


    // --- 5. INTERACTIVE DISTRICT EXPLORER (SECTION 2) ---
    const districtButtons = document.querySelectorAll('.district-btn');
    const districtInfoContainer = document.getElementById('district-info');

    const districtData = {
        muang: {
            title: "อำเภอเมืองกำแพงเพชร",
            highlight: "ศูนย์กลางการเมือง การปกครอง และประวัติศาสตร์มรดกโลก",
            description: "เป็นศูนย์ราชการและเขตที่ตั้งโบราณสถานที่หนาแน่นที่สุด ทั้งฝั่งตะวันตก (นครชุม: วัดพระบรมธาตุ) และฝั่งตะวันออก (ชากังราว: วัดพระแก้ว วัดอรัญญิก) นับเป็นจุดรวมการสัญจรและท่องเที่ยว"
        },
        lankrabue: {
            title: "อำเภอลานกระบือ",
            highlight: "ขุมทรัพย์พลังงาน แหล่งน้ำมันดิบสิริกิติ์",
            description: "แหล่งพลังงานปิโตรเลียมบนบกที่ใหญ่ที่สุดในประเทศ พลิกโฉมหน้าเศรษฐกิจของกำแพงเพชรและประเทศไทย ตั้งอยู่ทางตะวันออกเฉียงเหนือของจังหวัด"
        },
        khlonglan: {
            title: "อำเภอคลองลาน",
            highlight: "สวรรค์แห่งขุนเขาและน้ำตกใหญ่ชั้นเลิศ",
            description: "เขตอุทยานแห่งชาติคลองลาน พื้นที่ป่าเทือกเขาถนนธงชัยฝั่งตะวันตก เป็นที่ตั้งของน้ำตกคลองลานที่อลังการ แหล่งต้นน้ำปิง และเป็นที่อยู่อาศัยของชาวไทยภูเขาหลากหลายกลุ่มชาติพันธุ์"
        },
        khanu: {
            title: "อำเภอขาณุวรลักษบุรี",
            highlight: "ประตูด่านใต้ริมแม่น้ำปิง แหล่งเกษตรกรรมหลัก",
            description: "อำเภอขนาดใหญ่ทางใต้สุด เป็นประตูหลักต้อนรับผู้เดินทางจากภาคกลางตอนล่าง โดดเด่นด้านการเกษตร ทำนาข้าว อ้อย มันสำปะหลัง และเป็นจุดสัญจรทางน้ำประวัติศาสตร์"
        },
        others: {
            title: "อีก 7 อำเภอแห่งความสมบูรณ์แบบ",
            highlight: "พรานกระต่าย, ไทรงาม, คลองขลุง, ทรายทองวัฒนา, ปางศิลาทอง, บึงสามัคคี, โกสัมพีนคร",
            description: "แต่ละอำเภอมีจุดเด่นเช่น อ.พรานกระต่าย (หินอ่อนชั้นดี), อ.ไทรงาม (ข้าวหอมมะลิชนะรางวัล), อ.โกสัมพีนคร (แก่งเกาะร้อยทางธรรมชาติ), อ.คลองขลุง (อู่ข้าวอู่น้ำริมปิง) เป็นต้น"
        }
    };

    districtButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            districtButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const key = button.getAttribute('data-district');
            const data = districtData[key];

            districtInfoContainer.style.opacity = 0;
            
            setTimeout(() => {
                districtInfoContainer.innerHTML = `
                    <h4>${data.title}</h4>
                    <p class="highlight-text">${data.highlight}</p>
                    <p>${data.description}</p>
                `;
                districtInfoContainer.style.opacity = 1;
            }, 200);
        });
    });


    // --- 6. TIMELINE NAV SLIDER (SECTION 3) ---
    const timelineNavButtons = document.querySelectorAll('.timeline-nav-btn');
    const timelineContents = document.querySelectorAll('.timeline-content');

    timelineNavButtons.forEach(button => {
        button.addEventListener('click', () => {
            timelineNavButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const targetTime = button.getAttribute('data-time');
            timelineContents.forEach(content => {
                content.classList.remove('active');
                if (content.getAttribute('id') === targetTime) {
                    content.classList.add('active');
                }
            });
        });
    });


    // --- 7. ACCORDION MULTI-MENU (SECTION 4) ---
    const accordionTitles = document.querySelectorAll('.accordion-title');

    accordionTitles.forEach(title => {
        title.addEventListener('click', () => {
            const nextContent = title.nextElementSibling;
            const isActive = title.classList.contains('active');

            // Close all contents
            accordionTitles.forEach(t => {
                t.classList.remove('active');
                t.nextElementSibling.style.display = 'none';
            });

            // Toggle selected content
            if (!isActive) {
                title.classList.add('active');
                nextContent.style.display = 'block';
            }
        });
    });


    // --- 8. EDUCATIONAL INTERACTIVE QUIZ (ม.3) ---
    const quizQuestions = [
        {
            question: "ข้อใดกล่าวถึงคุณสมบัติและแหล่งที่มาของ 'ศิลาแลง' ซึ่งเป็นวัสดุหลักในการสร้างโบราณสถานกำแพงเพชรได้ถูกต้อง?",
            options: [
                "ก. เป็นหินตะกอนที่มีเหล็กและอลูมิเนียมออกไซด์มาก พบในเขตที่ราบลอนลูกคลื่น ขุดขึ้นมาแล้วจะแข็งตัวเมื่อถูกอากาศ",
                "ข. เป็นหินอัคนีประเภทหินแกรนิตที่เกิดจากการปะทุของภูเขาไฟในเขตทิวเขาถนนธงชัย",
                "ค. เป็นหินทรายสีแดงที่ช่างขุดเจาะมาจากใต้น้ำของแม่น้ำปิงเพื่อความแข็งแกร่ง",
                "ง. เป็นหินปูนป่นละเอียดที่นำมาผสมกับยางไม้ธรรมชาติเพื่อปั้นรูปประดับ"
            ],
            correct: 0,
            explanation: "ถูกต้องครับ! ศิลาแลง (Laterite) เกิดจากกระบวนการผุพังของหินที่มีเหล็กและอะลูมิเนียมมาก ธรรมชาติของมันเมื่ออยู่ใต้ดินจะอ่อนตัวสามารถขุดและตัดเป็นบล็อกๆ ได้ง่าย แต่เมื่อขุดขึ้นมาสัมผัสอากาศจะเกิดปฏิกิริยาเคมีตากลมแดดแล้วค่อยๆ แข็งตัวขึ้นจนแกร่งเหมือนหิน ช่างโบราณจึงนำมาใช้ก่อสร้างฐานรากพุทธสถานได้อย่างคงทน"
        },
        {
            question: "ในทางรัฐศาสตร์และประวัติศาสตร์ การที่เมืองกำแพงเพชรทำหน้าที่เป็น 'เมืองหน้าด่าน' หรือ 'เมืองลูกหลวง' มีความสำคัญอย่างไรต่อนครสุโขทัย?",
            options: [
                "ก. เป็นศูนย์กลางการค้าเครื่องสังคโลกส่งออกไปยังต่างประเทศทางทะเล",
                "ข. เป็นเมืองกันชนทางยุทธศาสตร์คอยป้องกันข้าศึกศัตรูที่จะยกทัพมารุกรานราชธานี",
                "ค. เป็นสถานที่จัดพิธีราชาภิเษกของกษัตริย์ราชวงศ์พระร่วงทุกพระองค์",
                "ง. เป็นเขตปกครองพิเศษสำหรับกักกันเชลยศึกสงคราม"
            ],
            correct: 1,
            explanation: "ถูกต้องครับ! เมืองหน้าด่านหรือเมืองลูกหลวง เช่น ชากังราว นครชุม มีตำแหน่งที่ตั้งเป็นจุดยุทธศาสตร์ที่เหมาะสมในการสกัดกั้นการเดินทัพของอริราชศัตรูที่จะขึ้นมาตีกรุงสุโขทัย หรือขึ้นลงผ่านแม่น้ำปิง ช่วยป้องกันไม่ให้ราชธานี (สุโขทัย) ถูกจู่โจมแบบฉับพลัน"
        },
        {
            question: "ศิลาจารึกนครชุม (หลักที่ 3) ซึ่งเป็นหลักฐานทางประวัติศาสตร์ชิ้นสำคัญของกำแพงเพชร ถูกสร้างขึ้นโดยกษัตริย์พระองค์ใด และเกี่ยวข้องกับเหตุการณ์สำคัญใด?",
            options: [
                "ก. พญามังรายมหาราช - สถาปนาเมืองเชียงใหม่และทำสัญญาสามกษัตริย์",
                "ข. พ่อขุนรามคำแหงมหาราช - การประดิษฐ์อักษรไทย (ลายสือไทย)",
                "ค. พระมหาธรรมราชาที่ 1 (พญาลิไท) - การสถาปนาพระบรมสารีริกธาตุและปลูกต้นศรีมหาโพธิ์ ณ วัดพระบรมธาตุนครชุม",
                "ง. สมเด็จพระบรมไตรโลกนาถ - การตรากฎหมายตราสามดวง"
            ],
            correct: 2,
            explanation: "ถูกต้องครับ! ในปี พ.ศ. 1900 พระมหาธรรมราชาที่ 1 (พญาลิไท) ทรงสถาปนาพระบรมสารีริกธาตุที่นำมาจากศรีลังกาประดิษฐาน ณ วัดพระบรมธาตุนครชุม (ฝั่งตะวันตก) และทรงปลูกต้นพระศรีมหาโพธิ์ ซึ่งเหตุการณ์ทำนุบำรุงพระศาสนานี้ถูกจารึกไว้ในศิลาจารึกนครชุมหลักที่ 3 เพื่อบอกเล่าแก่ชนรุ่นหลัง"
        },
        {
            question: "ข้อใดอธิบายความหมายดั้งเดิมของคำว่า 'นบพระ' และ 'เล่นเพลง' ในงานประเพณีประจำปีของจังหวัดกำแพงเพชรได้สอดคล้องกับจารึกโบราณมากที่สุด?",
            options: [
                "ก. นบพระ หมายถึง การบวชชี; เล่นเพลง หมายถึง การประกวดเพลงฉ่อยระดับชาติ",
                "ข. นบพระ หมายถึง การกราบไหว้บูชาพระบรมธาตุ; เล่นเพลง หมายถึง การละเล่นร้องเพลงพื้นบ้านเพื่อความรื่นเริงและพักผ่อนหย่อนใจ",
                "ค. นบพระ หมายถึง การแห่ผ้าห่มองค์พระบรมธาตุ; เล่นเพลง หมายถึง การประโคมวงปี่พาทย์นางหงส์ในงานศพ",
                "ง. นบพระ หมายถึง การทำบุญตักบาตรกล้วยไข่; เล่นเพลง หมายถึง การแสดงละครชาตรีในเขตอรัญญิก"
            ],
            correct: 1,
            explanation: "ถูกต้องครับ! 'นบพระ' เป็นคำไทยโบราณแปลว่า ไหว้พระบูชาพระบรมสารีริกธาตุ ส่วน 'เล่นเพลง' คือเมื่อพุทธศาสนิกชนจากทั่วสารทิศพากันเดินทางมาพักแรมทำบุญใหญ่ร่วมกัน จึงเกิดการรวมตัวร้องเพลงพื้นบ้านโต้ตอบกัน (เพลงฉ่อย เพลงอีแซว เพลงเกี้ยวพาราสี) เพื่อความบันเทิงผ่อนคลาย"
        },
        {
            question: "หากต้องการพานักเรียนไปทัศนศึกษาศึกษาโบราณสถานของกำแพงเพชรที่สร้างขึ้นในป่าบนเนินเขา เพื่อเรียนรู้วิถีปฏิบัติของพระสงฆ์ฝ่ายอรัญวาสี (ฝ่ายวิปัสสนาธุระ) ควรเลือกไปที่พื้นที่ใด?",
            options: [
                "ก. เขตโบราณสถานฝั่งตะวันตก (เมืองนครชุม)",
                "ข. อุทยานแห่งชาติแม่วงก์บริเวณช่องเย็น",
                "ค. เขตโบราณสถานอรัญญิก (นอกกำแพงเมืองทิศเหนือ) เช่น วัดช้างรอบ วัดพระสี่อิริยาบถ",
                "ง. พิพิธภัณฑสถานแห่งชาติ กำแพงเพชร"
            ],
            correct: 2,
            explanation: "ถูกต้องครับ! เขตอรัญญิกคือโบราณสถานกลุ่มวัดนอกกำแพงเมืองด้านทิศเหนือ ตั้งอยู่บนเนินเขาลูกรัง เหมาะสำหรับการจำพรรษาของพระสงฆ์ฝ่ายอรัญวาสี (พระป่า) ซึ่งเน้นปฏิบัติด้านวิปัสสนากรรมฐานอยู่ในป่าห่างไกลจากความวุ่นวายในเมือง"
        }
    ];

    let currentQuestionIndex = 0;
    let score = 0;
    let studentName = "ผู้เรียนรู้ยอดเยี่ยม ม.3";

    const questionNumText = document.getElementById('question-num');
    const scoreLiveText = document.getElementById('score-live');
    const questionText = document.getElementById('quiz-question-text');
    const optionsContainer = document.getElementById('quiz-options-container');
    const feedbackBox = document.getElementById('quiz-feedback-box');
    const feedbackTitle = document.getElementById('feedback-title');
    const feedbackText = document.getElementById('feedback-text');
    const nextQuestionBtn = document.getElementById('btn-next-question');
    const progressFill = document.getElementById('progress-fill');

    const quizCard = document.getElementById('quiz-card');
    const quizResultScreen = document.getElementById('quiz-result-screen');
    const finalScoreText = document.getElementById('final-score');
    const resultMessage = document.getElementById('result-message');

    const restartQuizBtn = document.getElementById('btn-restart-quiz');
    const printCertBtn = document.getElementById('btn-print-cert');
    const certStudentName = document.getElementById('cert-student-name');

    const nameModal = document.getElementById('name-modal');
    const submitNameBtn = document.getElementById('btn-submit-name');
    const inputStudentName = document.getElementById('input-student-name');

    function loadQuestion() {
        // Reset feedback
        feedbackBox.classList.add('hidden');
        
        const currentQuestion = quizQuestions[currentQuestionIndex];
        
        // Progress and header stats
        const progressPercentage = ((currentQuestionIndex) / quizQuestions.length) * 100;
        progressFill.style.width = `${progressPercentage}%`;
        questionNumText.innerText = `ข้อที่ ${currentQuestionIndex + 1}/${quizQuestions.length}`;
        scoreLiveText.innerText = `คะแนน: ${score}`;

        // Populate question and options
        questionText.innerText = currentQuestion.question;
        optionsContainer.innerHTML = '';

        currentQuestion.options.forEach((option, index) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerText = option;
            btn.addEventListener('click', () => selectOption(index, btn));
            optionsContainer.appendChild(btn);
        });
    }

    function selectOption(selectedIndex, selectedBtn) {
        const currentQuestion = quizQuestions[currentQuestionIndex];
        const allOptionBtns = optionsContainer.querySelectorAll('.option-btn');

        // Disable all option buttons after answer
        allOptionBtns.forEach(btn => btn.disabled = true);

        if (selectedIndex === currentQuestion.correct) {
            // Correct Answer
            score++;
            selectedBtn.classList.add('correct');
            feedbackTitle.innerHTML = `<i class="fa-solid fa-circle-check"></i> ถูกต้องเก่งมาก!`;
            feedbackTitle.className = 'success';
        } else {
            // Wrong Answer
            selectedBtn.classList.add('wrong');
            // Highlight the correct one
            allOptionBtns[currentQuestion.correct].classList.add('correct');
            feedbackTitle.innerHTML = `<i class="fa-solid fa-circle-xmark"></i> ยังไม่ถูกนะข้อนี้...`;
            feedbackTitle.className = 'failure';
        }

        // Show feedback text
        feedbackText.innerText = currentQuestion.explanation;
        feedbackBox.classList.remove('hidden');
        
        // Update live score in header
        scoreLiveText.innerText = `คะแนน: ${score}`;
        
        // Set progress bar to current completion if last
        if (currentQuestionIndex === quizQuestions.length - 1) {
            progressFill.style.width = '100%';
        }
    }

    nextQuestionBtn.addEventListener('click', () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizQuestions.length) {
            loadQuestion();
        } else {
            showQuizResults();
        }
    });

    function showQuizResults() {
        quizCard.classList.add('hidden');
        
        // Select message based on score
        let msg = "";
        if (score === 5) {
            msg = "ยอดเยี่ยมมาก! น้องตอบถูกหมดทุกข้อ แสดงว่าตั้งใจเรียนรู้อย่างละเอียด มีคุณสมบัติผู้เชี่ยวชาญประวัติศาสตร์ระดับชาติเลยทีเดียว!";
        } else if (score >= 3) {
            msg = "ผ่านการเกณฑ์เรียนรู้ที่ดีมาก! น้องมีความเข้าใจโครงสร้างหลักของกำแพงเพชรมรดกโลกเป็นอย่างดี ลองอ่านทบทวนเพื่อเก็บคะแนนเต็มเพิ่มเติมได้นะครับ";
        } else {
            msg = "น้องยังทบทวนความรู้ไม่ครบถ้วนนะ ไม่เป็นไรครับ ประวัติศาสตร์ต้องฝึกทบทวนและเรียนรู้ ลองย้อนขึ้นไปอ่านบทเรียนด้านบนแล้วลงมาท้าทายใหม่อีกรอบ!";
        }
        
        finalScoreText.innerText = `${score}/${quizQuestions.length}`;
        resultMessage.innerText = msg;
        
        // Open Modal to ask name
        nameModal.classList.add('show');
    }

    submitNameBtn.addEventListener('click', () => {
        const nameVal = inputStudentName.value.trim();
        if (nameVal !== "") {
            studentName = nameVal;
        }
        certStudentName.innerText = studentName;
        nameModal.classList.remove('show');
        quizResultScreen.classList.remove('hidden');
    });

    restartQuizBtn.addEventListener('click', () => {
        currentQuestionIndex = 0;
        score = 0;
        quizResultScreen.classList.add('hidden');
        quizCard.classList.remove('hidden');
        loadQuestion();
    });

    printCertBtn.addEventListener('click', () => {
        window.print();
    });

    // Initialize Quiz
    loadQuestion();
});
