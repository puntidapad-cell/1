const questions = [
    // --- 1. Basic Concepts & Intro ---
    {
        question: "1. โปรแกรมคอมพิวเตอร์คืออะไร?",
        options: ["A. อุปกรณ์แข็งๆ ที่จับต้องได้ (Hardware)", "B. ชุดคำสั่งที่สั่งให้คอมพิวเตอร์ทำงาน (Software)", "C. ข้อมูลที่พิมพ์ลงในกระดาษ", "D. ระบบไฟฟ้าภายในคอมพิวเตอร์"],
        answer: 1
    },
    {
        question: "2. ผู้ที่เขียนเขียนโปรแกรมคอมพิวเตอร์ เรียกว่าอะไร?",
        options: ["A. Gamer", "B. YouTuber", "C. Programmer", "D. Hacker"],
        answer: 2
    },
    {
        question: "3. ภาษาคอมพิวเตอร์ภาษาใด ที่เครื่องคอมพิวเตอร์เข้าใจได้ทันทีโดยไม่ต้องแปล?",
        options: ["A. Python", "B. Java", "C. Machine Language (ภาษาเครื่อง)", "D. Basic"],
        answer: 2
    },
    {
        question: "4. ขั้นตอนแรกของการพัฒนาโปรแกรมคืออะไร?",
        options: ["A. เขียนโค้ดทันที", "B. วิเคราะห์ปัญหาและวางแผน (Algorithm)", "C. ซื้อคอมพิวเตอร์ใหม่", "D. ขายโปรแกรม"],
        answer: 1
    },
    {
        question: "5. 'Algorithm' (อัลกอริทึม) หมายถึงอะไร?",
        options: ["A. ชื่อไวรัสคอมพิวเตอร์", "B. ลำดับขั้นตอนการทำงานที่ชัดเจน", "C. ยี่ห้อคอมพิวเตอร์", "D. โปรแกรมเล่นเกม"],
        answer: 1
    },

    // --- 2. System Software & OS ---
    {
        question: "6. ข้อใดจัดเป็น 'ซอฟต์แวร์ระบบ' (System Software)?",
        options: ["A. Google Chrome", "B. Microsoft Word", "C. Windows 11", "D. ROV"],
        answer: 2
    },
    {
        question: "7. ระบบปฏิบัติการ (OS) มีหน้าที่หลักคืออะไร?",
        options: ["A. พิมพ์เอกสาร", "B. ตกแต่งรูปภาพ", "C. จัดการทรัพยากรและเป็นตัวกลางระหว่างฮาร์ดแวร์กับผู้ใช้", "D. เล่นเพลง"],
        answer: 2
    },
    {
        question: "8. OS ในข้อใด ที่นิยมใช้บนเครื่องโทรศัพท์มือถือมากที่สุด?",
        options: ["A. Windows", "B. Android", "C. Linux", "D. macOS"],
        answer: 1
    },
    {
        question: "9. ข้อใด *ไม่ใช่* ระบบปฏิบัติการ?",
        options: ["A. Microsoft Windows", "B. Linux", "C. macOS", "D. Microsoft Edge"],
        answer: 3
    },
    {
        question: "10. โปรแกรม 'Driver' (ไดรเวอร์) มีความสำคัญอย่างไร?",
        options: ["A. ช่วยขับรถ", "B. ช่วยให้ OS สื่อสารกับอุปกรณ์ฮาร์ดแวร์ได้", "C. ช่วยพิมพ์งานเร็วขึ้น", "D. ช่วยฆ่าไวรัส"],
        answer: 1
    },

    // --- 3. Application Software ---
    {
        question: "11. หากต้องการพิมพ์รายงาน ส่งครู ควรใช้โปรแกรมใด?",
        options: ["A. Microsoft Excel", "B. Microsoft PowerPoint", "C. Microsoft Word", "D. Adobe Photoshop"],
        answer: 2
    },
    {
        question: "12. โปรแกรมใดเหมาะกับการ 'คำนวณตัวเลข' และสร้างกราฟที่สุด?",
        options: ["A. Microsoft Excel", "B. Microsoft Word", "C. Notepad", "D. Paint"],
        answer: 0
    },
    {
        question: "13. โปรแกรมใดใช้สำหรับ 'นำเสนองาน' (Presentation)?",
        options: ["A. Microsoft Access", "B. Microsoft PowerPoint", "C. Adobe Reader", "D. WinZip"],
        answer: 1
    },
    {
        question: "14. ข้อใดคือโปรแกรมสำหรับ 'ท่องอินเทอร์เน็ต' (Web Browser)?",
        options: ["A. Google Chrome", "B. Facebook", "C. Line", "D. YouTube"],
        answer: 0
    },
    {
        question: "15. โปรแกรม Photoshop จัดเป็นซอฟต์แวร์ประเภทใด?",
        options: ["A. ประมวลผลคำ", "B. ตารางทำงาน", "C. กราฟิกและมัลติมีเดีย", "D. จัดการฐานข้อมูล"],
        answer: 2
    },

    // --- 4. IPO Cycle & Hardware ---
    {
        question: "16. กระบวนการทำงานพื้นฐานของคอมพิวเตอร์คือข้อใด?",
        options: ["A. Input -> Process -> Output", "B. Eat -> Sleep -> Play", "C. Output -> Input -> Process", "D. Process -> Output -> Input"],
        answer: 0
    },
    {
        question: "17. อุปกรณ์ใดทำหน้าที่รับข้อมูล (Input Unit)?",
        options: ["A. จอภาพ (Monitor)", "B. คีย์บอร์ด (Keyboard)", "C. ลำโพง (Speaker)", "D. เครื่องพิมพ์ (Printer)"],
        answer: 1
    },
    {
        question: "18. CPU เปรียบเสมือนอวัยวะใดของมนุษย์?",
        options: ["A. ตา", "B. มือ", "C. สมอง", "D. ปาก"],
        answer: 2
    },
    {
        question: "19. RAM ทำหน้าที่อะไร?",
        options: ["A. เก็บข้อมูลถาวร", "B. เก็บข้อมูลชั่วคราวขณะเปิดโปรแกรม", "C. ประมวลผลภาพ", "D. จ่ายไฟให้คอมพิวเตอร์"],
        answer: 1
    },
    {
        question: "20. หากต้องการเก็บรูปภาพไว้ดูวันหลัง ต้องเก็บไว้ที่ใด?",
        options: ["A. RAM", "B. Hard Disk / SSD", "C. CPU", "D. Monitor"],
        answer: 1
    },

    // --- 5. Programming Languages ---
    {
        question: "21. ข้อใด *ไม่ใช่* ภาษาคอมพิวเตอร์?",
        options: ["A. Python", "B. Java", "C. HTML", "D. Thai (ภาษาไทย)"],
        answer: 3
    },
    {
        question: "22. ภาษาคอมพิวเตอร์ระดับสูง (High-level) มีลักษณะอย่างไร?",
        options: ["A. ใช้เลข 0 และ 1 เท่านั้น", "B. ใกล้เคียงภาษามนุษย์ (อังกฤษ) อ่านเข้าใจง่าย", "C. คอมพิวเตอร์เข้าใจได้ทันที", "D. ยากกว่าภาษาเครื่อง"],
        answer: 1
    },
    {
        question: "23. ตัวแปลภาษาคอมพิวเตอร์มีหน้าที่อะไร?",
        options: ["A. แปลไทยเป็นอังกฤษ", "B. แปลภาษาโปรแกรมเป็นภาษาเครื่อง", "C. แปลเสียงเป็นข้อความ", "D. แปลข้อความเป็นภาพ"],
        answer: 1
    },
    {
        question: "24. ภาษา Python นิยมนำไปใช้ทำอะไร?",
        options: ["A. ซ่อมคอมพิวเตอร์", "B. งาน Data Science และ AI", "C. พิมพ์เอกสาร", "D. ตัดต่อวิดีโอ"],
        answer: 1
    },
    {
        question: "25. ภาษา HTML ใช้สำหรับทำอะไร?",
        options: ["A. สร้างหน้าเว็บไซต์", "B. สร้างระบบปฏิบัติการ", "C. คำนวณภาษี", "D. ควบคุมหุ่นยนต์"],
        answer: 0
    },

    // --- 6. Utility & Maintenance ---
    {
        question: "26. โปรแกรม Antivirus มีหน้าที่อะไร?",
        options: ["A. เพิ่มความเร็วเน็ต", "B. ป้องกันและกำจัดไวรัสคอมพิวเตอร์", "C. ช่วยดาวน์โหลดไฟล์", "D. เล่นหนัง"],
        answer: 1
    },
    {
        question: "27. การ 'บีบอัดไฟล์' (File Compression) มีประโยชน์อย่างไร?",
        options: ["A. ทำให้ไฟล์มีขนาดเล็กลง ประหยัดพื้นที่", "B. ทำให้ไฟล์สวยขึ้น", "C. ทำให้ไฟล์เปิดเร็วขึ้น", "D. ทำให้ไฟล์กลายเป็นเพลง"],
        answer: 0
    },
    {
        question: "28. โปรแกรมใดที่ช่วยล้างไฟล์ขยะในเครื่อง?",
        options: ["A. Disk Cleanup", "B. Paint", "C. Calculator", "D. Camera"],
        answer: 0
    },
    {
        question: "29. หากคอมพิวเตอร์ค้าง ไม่ตอบสนอง ควรทำอย่างไรเป็นอันดับแรก?",
        options: ["A. ทุบหน้าจอ", "B. ถอดปลั๊กทันที", "C. กด Ctrl+Alt+Delete เพื่อจบการทำงานโปรแกรม", "D. ราดน้ำใส่"],
        answer: 2
    },
    {
        question: "30. การ Update Windows มีความสำคัญอย่างไร?",
        options: ["A. เปลืองเน็ต", "B. อุดช่องโหว่ความปลอดภัยและเพิ่มฟีเจอร์", "C. ทำให้เครื่องช้าลงเสมอ", "D. ไม่มีประโยชน์"],
        answer: 1
    },

    // --- 7. Digital Literacy & General ---
    {
        question: "31. นามสกุลไฟล์ .docx คือไฟล์ของโปรแกรมใด?",
        options: ["A. Excel", "B. PowerPoint", "C. Word", "D. Photoshop"],
        answer: 2
    },
    {
        question: "32. นามสกุลไฟล์ .jpg และ .png คือไฟล์ประเภทใด?",
        options: ["A. รูปภาพ", "B. เสียง", "C. วิดีโอ", "D. ข้อความ"],
        answer: 0
    },
    {
        question: "33. Cloud Storage คืออะไร?",
        options: ["A. ก้อนเมฆบนฟ้า", "B. พื้นที่เก็บข้อมูลออนไลน์ผ่านอินเทอร์เน็ต", "C. ยี่ห้อ Flash Drive", "D. โปรแกรมสภาพอากาศ"],
        answer: 1
    },
    {
        question: "34. ข้อใดคือตัวอย่างของ Cloud Storage?",
        options: ["A. Google Drive", "B. Flash Drive", "C. Hard Disk", "D. RAM"],
        answer: 0
    },
    {
        question: "35. ปุ่มลัด (Shortcut) สำหรับ 'คัดลอก' (Copy) คือ?",
        options: ["A. Ctrl + V", "B. Ctrl + C", "C. Ctrl + X", "D. Ctrl + Z"],
        answer: 1
    },
    {
        question: "36. ปุ่มลัด (Shortcut) สำหรับ 'วาง' (Paste) คือ?",
        options: ["A. Ctrl + V", "B. Ctrl + C", "C. Ctrl + P", "D. Ctrl + S"],
        answer: 0
    },
    {
        question: "37. ปุ่มลัด (Shortcut) สำหรับ 'เลิกทำ' (Undo) คือ?",
        options: ["A. Ctrl + U", "B. Ctrl + Z", "C. Ctrl + Y", "D. Ctrl + A"],
        answer: 1
    },
    {
        question: "38. ข้อใดเป็นการตั้งรหัสผ่าน (Password) ที่ปลอดภัย?",
        options: ["A. 123456", "B. password", "C. วันเดือนปีเกิด", "D. ผสมตัวอักษรพิมพ์เล็ก-ใหญ่ ตัวเลข และสัญลักษณ์"],
        answer: 3
    },
    {
        question: "39. หากต้องการค้นหาข้อมูลบนอินเทอร์เน็ต ต้องใช้บริการของใคร?",
        options: ["A. Search Engine (เช่น Google)", "B. Word Processor", "C. Spreadsheet", "D. Database"],
        answer: 0
    },
    {
        question: "40. โปรแกรมคอมพิวเตอร์สร้างประโยชน์ในด้านใดบ้าง?",
        options: ["A. การศึกษา", "B. การแพทย์", "C. ความบันเทิง", "D. ถูกทุกข้อ"],
        answer: 3
    }
];

const quizContainer = document.getElementById('quiz-container');

function loadQuiz() {
    quizContainer.innerHTML = '';
    questions.forEach((q, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.classList.add('question-card');

        let optionsHtml = '';
        q.options.forEach((opt, optIndex) => {
            optionsHtml += `
                <label>
                    <input type="radio" name="question${index}" value="${optIndex}">
                    ${opt}
                </label>
            `;
        });

        questionDiv.innerHTML = `
            <h3>${q.question}</h3>
            <div class="options">${optionsHtml}</div>
        `;
        quizContainer.appendChild(questionDiv);
    });
}

document.getElementById('submit-quiz').addEventListener('click', () => {
    let score = 0;

    questions.forEach((q, index) => {
        const selected = document.querySelector(`input[name="question${index}"]:checked`);
        const questionCard = quizContainer.children[index];

        // Reset colors
        questionCard.style.border = "none";

        if (selected) {
            if (parseInt(selected.value) === q.answer) {
                score++;
                questionCard.style.border = "2px solid #00ff88"; // Green for correct
            } else {
                questionCard.style.border = "2px solid #ff007a"; // Red for wrong
            }
        }
    });

    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = `คุณได้ ${score} / ${questions.length} คะแนน! <br> ${score === 3 ? '🎉 สุดยอดมาก!' : '✌️ พยายามต่อไปนะ'}`;
});

// Initialize Quiz only if container exists
if (document.getElementById('quiz-container')) {
    loadQuiz();
}

// Modal Functions
function openModal(modalId) {
    document.getElementById('modal-overlay').style.display = 'block';
    document.getElementById(modalId).style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeModal() {
    document.getElementById('modal-overlay').style.display = 'none';
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => modal.style.display = 'none');
    document.body.style.overflow = 'auto'; // Restore scrolling
}

// Close modal on Escape key
document.addEventListener('keydown', (event) => {
    if (event.key === "Escape") {
        closeModal();
    }
});
