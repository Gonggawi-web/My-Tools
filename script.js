// รอให้หน้าเว็บโหลดเสร็จก่อนค่อยเริ่มทำงาน
document.addEventListener('DOMContentLoaded', () => {

    // ---------------------------------------------------
    // --- ส่วนที่ 1: จัดการการสลับแท็บ (เหมือนเดิม) ---
    // ---------------------------------------------------
    const tabLinks = document.querySelectorAll('.tab-link');
    const tabContents = document.querySelectorAll('.tab-content');

    tabLinks.forEach(link => {
        link.addEventListener('click', () => {
            const tabName = link.dataset.tab;
            tabLinks.forEach(btn => btn.classList.remove('active'));
            link.classList.add('active');
            tabContents.forEach(content => content.classList.remove('active'));
            document.getElementById(tabName).classList.add('active');
        });
    });

    // ---------------------------------------------------
    // --- ส่วนที่ 2: จัดการการสุ่มไอเดีย (เหมือนเดิม) ---
    // ---------------------------------------------------
    const spinButton = document.getElementById('spinButton');
    const ideaResult = document.getElementById('ideaResult');
    const genres = ['เศร้า', 'ตลก', 'อบอุ่นใจ', 'สยองขวัญ', 'ไซไฟ'];
    const characters = ['คนแก่', 'หมาจรจัด', 'นักบินอวกาศ', 'เด็กน้อย', 'AI'];
    const places = ['ร้านกาแฟ', 'ริมทะเล', 'อวกาศ', 'ตลาดสด', 'ใต้ดิน'];

    spinButton.addEventListener('click', () => {
        const genre = genres[Math.floor(Math.random() * genres.length)];
        const char = characters[Math.floor(Math.random() * characters.length)];
        const place = places[Math.floor(Math.random() * places.length)];
        ideaResult.textContent = `แนว: ${genre} | ตัวละคร: ${char} | สถานที่: ${place}`;
    });

    // ---------------------------------------------------
    // --- ส่วนที่ 3: โฟกัสวันนี้ (To-Do List) (ใหม่!) ---
    // ---------------------------------------------------
    const taskInput = document.getElementById('taskInput');
    const addTaskButton = document.getElementById('addTaskButton');
    const taskList = document.getElementById('taskList');

    // ฟังก์ชัน: โหลด Task จากหน่วยความจำ (localStorage)
    function loadTasks() {
        const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        tasks.forEach(taskText => {
            createTaskElement(taskText);
        });
    }

    // ฟังก์ชัน: บันทึก Task ทั้งหมดลงหน่วยความจำ
    function saveTasks() {
        const tasks = [];
        taskList.querySelectorAll('li span').forEach(taskElement => {
            tasks.push(taskElement.textContent);
        });
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    // ฟังก์ชัน: สร้าง Element ของ Task 1 ชิ้น
    function createTaskElement(taskText) {
        const li = document.createElement('li');
        const span = document.createElement('span');
        span.textContent = taskText;
        
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'ลบ';
        deleteButton.className = 'delete-task';
        
        deleteButton.addEventListener('click', () => {
            li.remove();
            saveTasks(); // บันทึกหลังลบ
        });
        
        li.appendChild(span);
        li.appendChild(deleteButton);
        taskList.appendChild(li);
    }

    // เมื่อกดปุ่ม "เพิ่ม"
    addTaskButton.addEventListener('click', () => {
        const taskText = taskInput.value.trim();
        if (taskText) {
            createTaskElement(taskText);
            saveTasks(); // บันทึกหลังเพิ่ม
            taskInput.value = ''; // เคลียร์ช่อง
        }
    });

    // ---------------------------------------------------
    // --- ส่วนที่ 4: คลัง Prompt (ใหม่!) ---
    // ---------------------------------------------------
    const promptTitleInput = document.getElementById('promptTitleInput');
    const promptTextInput = document.getElementById('promptTextInput');
    const savePromptButton = document.getElementById('savePromptButton');
    const promptList = document.getElementById('promptList');

    // ฟังก์ชัน: โหลด Prompt จากหน่วยความจำ
    function loadPrompts() {
        const prompts = JSON.parse(localStorage.getItem('prompts') || '[]');
        prompts.forEach(prompt => createPromptCard(prompt.title, prompt.text));
    }

    // ฟังก์ชัน: บันทึก Prompt ทั้งหมดลงหน่วยความจำ
    function savePrompts() {
        const prompts = [];
        promptList.querySelectorAll('.prompt-card').forEach(card => {
            prompts.push({
                title: card.querySelector('h4').textContent,
                text: card.querySelector('pre').textContent
            });
        });
        localStorage.setItem('prompts', JSON.stringify(prompts));
    }

    // ฟังก์ชัน: สร้าง "การ์ด" Prompt 1 ชิ้น
    function createPromptCard(title, text) {
        const card = document.createElement('div');
        card.className = 'prompt-card';
        
        const h4 = document.createElement('h4');
        h4.textContent = title;
        
        const pre = document.createElement('pre');
        pre.textContent = text;
        
        const buttonsDiv = document.createElement('div');
        buttonsDiv.className = 'buttons';
        
        const copyButton = document.createElement('button');
        copyButton.textContent = 'คัดลอก';
        copyButton.className = 'copy-prompt';
        copyButton.addEventListener('click', () => {
            navigator.clipboard.writeText(text)
                .then(() => alert('คัดลอก Prompt แล้วค่ะบอส!'))
                .catch(err => console.error('คัดลอกไม่สำเร็จ:', err));
        });
        
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'ลบ';
        deleteButton.className = 'delete-prompt';
        deleteButton.addEventListener('click', () => {
            card.remove();
            savePrompts(); // บันทึกหลังลบ
        });
        
        buttonsDiv.appendChild(copyButton);
        buttonsDiv.appendChild(deleteButton);
        card.appendChild(h4);
        card.appendChild(pre);
        card.appendChild(buttonsDiv);
        promptList.appendChild(card);
    }

    // เมื่อกดปุ่ม "บันทึก Prompt"
    savePromptButton.addEventListener('click', () => {
        const title = promptTitleInput.value.trim();
        const text = promptTextInput.value.trim();
        if (title && text) {
            createPromptCard(title, text);
            savePrompts(); // บันทึกหลังเพิ่ม
            promptTitleInput.value = '';
            promptTextInput.value = '';
        } else {
            alert('กรุณาใส่ทั้งชื่อและเนื้อหา Prompt นะคะบอส');
        }
    });

    // --- สั่งให้แอปโหลดของที่เคยบันทึกไว้ทันทีที่เปิด ---
    loadTasks();
    loadPrompts();

});