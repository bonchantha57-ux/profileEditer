document.addEventListener('DOMContentLoaded', function() {
    
    // --- Global State ---
    let currentTemplate = 'a';
    let selectedLanguages = [];
    let selectedSkills = [];
    let profileImageSrc = 'https://via.placeholder.com/180';

    // --- Element Caching ---
    const cvContainer = document.getElementById('cv-result-container');
    const loader = document.getElementById('loader');

    // --- Template Switching Logic ---
    const templateButtons = {
        'a': document.getElementById('template-a-btn'),
        'b': document.getElementById('template-b-btn'),
        'c': document.getElementById('template-c-btn')
    };
    Object.keys(templateButtons).forEach(key => {
        templateButtons[key].addEventListener('click', () => switchTemplate(key));
    });

    function switchTemplate(templateId) {
        currentTemplate = templateId;
        cvContainer.className = `cv-result template-${templateId}`;
        Object.keys(templateButtons).forEach(key => {
            templateButtons[key].classList.toggle('active', key === templateId);
        });
        updateCV();
    }

    // --- Language Management ---
    const availableLanguages = [ { name: 'Khmer', code: 'kh' }, { name: 'English', code: 'gb' }, { name: 'French', code: 'fr' }, { name: 'Chinese', code: 'cn' }, { name: 'Japanese', code: 'jp' }, { name: 'Korean', code: 'kr' }, { name: 'Thai', code: 'th' }, { name: 'Vietnamese', code: 'vn' }, { name: 'German', code: 'de' }, { name: 'Spanish', code: 'es' } ];
    const languageSelect = document.getElementById('language-select');
    availableLanguages.forEach(lang => { languageSelect.innerHTML += `<option value="${lang.code}">${lang.name}</option>`; });
    document.getElementById('add-language-btn').addEventListener('click', () => {
        const selectedCode = languageSelect.value;
        const selectedLangObj = availableLanguages.find(lang => lang.code === selectedCode);
        if (selectedLangObj && !selectedLanguages.some(lang => lang.code === selectedCode)) {
            selectedLanguages.push(selectedLangObj);
            renderLists(); updateCV();
        }
    });

    // --- Skill Management ---
    const skillNameInput = document.getElementById('skill-name-input');
    const skillLevelInput = document.getElementById('skill-level-input');
    document.getElementById('add-skill-btn').addEventListener('click', () => {
        const name = skillNameInput.value.trim();
        const level = parseInt(skillLevelInput.value);
        if (name && level >= 0 && level <= 100) {
            selectedSkills.push({ name, level });
            skillNameInput.value = ''; skillLevelInput.value = '';
            renderLists(); updateCV();
        }
    });

    // --- Render Helper for Form Lists ---
    function renderLists() {
        document.getElementById('selected-languages-list').innerHTML = selectedLanguages.map((lang, index) => `<div class="selected-item-tag"><span>${lang.name}</span><button type="button" class="remove-btn" onclick="removeLanguage(${index})">&times;</button></div>`).join('');
        document.getElementById('selected-skills-list').innerHTML = selectedSkills.map((skill, index) => `<div class="selected-item-tag"><span>${skill.name} (${skill.level}%)</span><button type="button" class="remove-btn" onclick="removeSkill(${index})">&times;</button></div>`).join('');
    }
    window.removeLanguage = function(index) { selectedLanguages.splice(index, 1); renderLists(); updateCV(); };
    window.removeSkill = function(index) { selectedSkills.splice(index, 1); renderLists(); updateCV(); };
    

    // --- Main CV Update Function ---
    function updateCV() {
        const softwareSkillsCheckboxes = document.querySelectorAll('input[name="software-skill"]:checked');
        const softwareSkills = Array.from(softwareSkillsCheckboxes).map(cb => cb.value);

        const data = {
            name: document.getElementById('name-input').value, jobTitle: document.getElementById('job-title-input').value,
            phone: document.getElementById('phone-input').value, phone2: document.getElementById('phone2-input').value,
            email: document.getElementById('email-input').value, address: document.getElementById('address-input').value,
            website: document.getElementById('website-input').value, profile: document.getElementById('profile-input').value,
            references: document.getElementById('reference-input').value, experience: document.getElementById('experience-input').value,
            education: document.getElementById('education-input').value, dob: document.getElementById('dob-input').value,
            nationality: document.getElementById('nationality-input').value, age: document.getElementById('age-input').value,
            sex: document.getElementById('sex-input').value, height: document.getElementById('height-input').value,
            pob: document.getElementById('pob-input').value, marital: document.getElementById('marital-input').value,
            health: document.getElementById('health-input').value, religion: document.getElementById('religion-input').value,
            passions: document.getElementById('passions-input').value, softwareSkills: softwareSkills
        };

        let cvHTML = '';
        if (currentTemplate === 'a') { cvHTML = generateTemplateA(data); } 
        else if (currentTemplate === 'b') { cvHTML = generateTemplateB(data); }
        else if (currentTemplate === 'c') { cvHTML = generateTemplateC(data); }
        
        cvContainer.innerHTML = cvHTML;
        
        const profilePicElement = cvContainer.querySelector('.profile-pic-output');
        if (profilePicElement) { profilePicElement.src = profileImageSrc; }
    }
    
    // --- Template Generation Functions ---
    function generateTemplateA(data) {
        const skillsList = selectedSkills.map(s => `<li>${s.name} (${s.level}%)</li>`).join('');
        const languagesList = selectedLanguages.map(l => `<div class="language-item"><img src="https://cdn.jsdelivr.net/gh/lipis/flag-icons@7/flags/4x3/${l.code}.svg" class="flag-img" alt="${l.name} flag"> ${l.name}</div>`).join('');
        return `
            <div class="left-column">
                <div class="profile-pic-container"><img class="profile-pic-output" alt="Profile"></div>
                <div class="cv-section-left"><h3>CONTACT</h3><p><i class="fas fa-phone"></i> <span>${data.phone}</span></p><p><i class="fas fa-envelope"></i> <span>${data.email}</span></p><p><i class="fas fa-map-marker-alt"></i> <span>${data.address}</span></p><p><i class="fas fa-globe"></i> <span>${data.website}</span></p></div>
                <div class="cv-section-left"><h3>SKILLS</h3><div id="skills-output"><ul>${skillsList}</ul></div></div>
                <div class="cv-section-left"><h3>LANGUAGES</h3><div id="languages-output">${languagesList}</div></div>
                <div class="cv-section-left"><h3>REFERENCE</h3><pre>${data.references}</pre></div>
            </div>
            <div class="right-column">
                <div class="header"><h1>${data.name || 'RICHARD SANCHEZ'}</h1><h2>${data.jobTitle || 'MARKETING MANAGER'}</h2></div>
                <div class="timeline">
                    <div class="cv-section-right"><div class="icon-container"><i class="fas fa-user"></i></div><h3>PROFILE</h3><p>${data.profile}</p></div>
                    <div class="cv-section-right"><div class="icon-container"><i class="fas fa-briefcase"></i></div><h3>WORK EXPERIENCE</h3><pre>${data.experience}</pre></div>
                    <div class="cv-section-right"><div class="icon-container"><i class="fas fa-graduation-cap"></i></div><h3>EDUCATION</h3><pre>${data.education}</pre></div>
                </div>
            </div>`;
    }
    function generateTemplateB(data) {
        const skillBars = selectedSkills.map(s => `<div class="skill-item"><span class="skill-name">${s.name}</span><div class="skill-bar-container"><div class="skill-level-bar" style="width: ${s.level}%;"></div></div></div>`).join('');
        return `
            <div class="left-column">
                <div class="profile-pic-container"><img class="profile-pic-output" alt="Profile"></div>
                <div class="cv-section-left"><h3>CONTACT ME</h3><p><i class="fas fa-phone"></i> <span>${data.phone}</span></p><p><i class="fas fa-envelope"></i> <span>${data.email}</span></p><p><i class="fas fa-globe"></i> <span>${data.website}</span></p><p><i class="fas fa-map-marker-alt"></i> <span>${data.address}</span></p></div>
                <div class="cv-section-left"><h3>REFERENCES</h3><pre>${data.references}</pre></div>
                <div class="cv-section-left"><h3>EDUCATION</h3><pre>${data.education}</pre></div>
            </div>
            <div class="right-column">
                <div class="header"><h1>${data.name || 'BRIAN R. BAXTER'}</h1><h2>${data.jobTitle || 'GRAPHIC & WEB DESIGNER'}</h2></div>
                <div class="timeline">
                    <div class="cv-section-right"><div class="icon-container"><i class="fas fa-user"></i></div><h3>ABOUT ME</h3><p>${data.profile}</p></div>
                    <div class="cv-section-right"><div class="icon-container"><i class="fas fa-briefcase"></i></div><h3>JOB EXPERIENCE</h3><pre>${data.experience}</pre></div>
                    <div class="cv-section-right"><div class="icon-container"><i class="fas fa-lightbulb"></i></div><h3>SKILLS</h3><div id="skills-output">${skillBars}</div></div>
                </div>
            </div>`;
    }
    function generateTemplateC(data) {
        const bioList = [ { label: 'Name', value: data.name }, { label: 'Date Of Birth', value: data.dob }, { label: 'Nationality', value: data.nationality }, { label: 'Age', value: data.age }, { label: 'Sex', value: data.sex } ].map(item => `<dt>${item.label}</dt><dd>: ${item.value || ''}</dd>`).join('');
        const personalDataList = [ { label: 'Name', value: data.name }, { label: 'Sex', value: data.sex }, { label: 'Height', value: data.height }, { label: 'Date of Birth', value: data.dob }, { label: 'Place of Birth', value: data.pob }, { label: 'Nationality', value: data.nationality }, { label: 'Marital Status', value: data.marital }, { label: 'Health', value: data.health }, { label: 'Religion', value: data.religion } ].map(item => `<dt>${item.label}</dt><dd>: ${item.value || ''}</dd>`).join('');
        const passions = data.passions.split(',').map(p => { const passion = p.trim().toLowerCase(); let icon = 'fa-solid fa-star'; if (passion.includes('research')) icon = 'fa-solid fa-flask-vial'; if (passion.includes('music')) icon = 'fa-solid fa-music'; if (passion.includes('reading')) icon = 'fa-solid fa-book-open-reader'; return `<div class="passion-item"><i class="${icon}"></i><p>${p.trim()}</p></div>`; }).join('');
        const softwareIcons = data.softwareSkills.map(skill => { const icons = { 'ps': 'fa-brands fa-adobe', 'ai': 'fa-brands fa-adobe', 'html': 'fa-brands fa-html5', 'css': 'fa-brands fa-css3-alt', 'js': 'fa-brands fa-js' }; return `<div class="soft-skill-item"><i class="${icons[skill] || 'fa-solid fa-laptop-code'}"></i></div>`; }).join('');
        const abilities = selectedSkills.map(s => `<div class="skill-item"><div class="skill-name">${s.name}</div><div class="skill-bar-container"><div class="skill-level-bar" style="width: ${s.level}%;"></div></div></div>`).join('');
        const languages = selectedLanguages.map(l => `<div class="language-item"><span>${l.name}</span> <div class="skill-bar-container"><div class="skill-level-bar" style="width: 100%;"></div></div> <img src="https://cdn.jsdelivr.net/gh/lipis/flag-icons@7/flags/4x3/${l.code}.svg" class="flag-img" alt="${l.name} flag"></div>`).join('');
        return `
            <div class="header-shape"></div>
            <div class="cv-header">
                <div class="profile-pic-container"><img class="profile-pic-output" alt="Profile"></div>
                <div class="header-info">
                    <h1>${data.name || 'BORN CHANTHA'}</h1>
                    <div class="contact-info">
                        <p><span class="contact-group"><i class="fa-solid fa-phone"></i> ${data.phone || ''}</span> <span class="contact-group"><i class="fa-brands fa-telegram"></i> ${data.phone2 || ''}</span></p>
                        <p><span class="contact-group"><i class="fa-solid fa-envelope"></i> ${data.email || ''}</span> <span class="contact-group"><i class="fa-brands fa-facebook"></i> ${data.website || ''}</span></p>
                        <p><i class="fa-solid fa-location-dot"></i> ${data.address || ''}</p>
                    </div>
                </div>
            </div>
            <div class="cv-body">
                <div class="left-column">
                    <div class="cv-section"><div class="section-header"><i class="fa-solid fa-user"></i> Biography</div><div class="section-content"><dl class="bio-grid">${bioList}</dl></div></div>
                    <div class="cv-section"><div class="section-header"><i class="fa-solid fa-graduation-cap"></i> Education</div><pre class="section-content">${data.education}</pre></div>
                    <div class="cv-section"><div class="section-header"><i class="fa-solid fa-briefcase"></i> Experience</div><pre class="section-content">${data.experience}</pre></div>
                    <div class="cv-section"><div class="section-header"><i class="fa-solid fa-heart"></i> Passions</div><div class="section-content passions-container">${passions}</div></div>
                    <div class="cv-section"><div class="section-header"><i class="fa-solid fa-laptop-code"></i> Software Skill</div><div class="section-content soft-skills-container">${softwareIcons}</div></div>
                </div>
                <div class="right-column">
                    <div class="cv-section"><div class="section-header"><i class="fa-solid fa-star"></i> Abilities</div><div id="abilities-output" class="section-content">${abilities}</div></div>
                    <div class="cv-section"><div class="section-header"><i class="fa-solid fa-globe"></i> Language</div><div id="languages-output" class="section-content">${languages}</div></div>
                    <div class="cv-section"><div class="section-header"><i class="fa-solid fa-circle-info"></i> Personaldata</div><div class="section-content"><dl class="bio-grid">${personalDataList}</dl></div></div>
                </div>
            </div>`;
    }

    // --- Image Preview ---
    const imageInput = document.getElementById('image-input');
    imageInput.addEventListener('change', function(event) {
        if (event.target.files && event.target.files[0]) {
            const reader = new FileReader();
            reader.onload = function(e) {
                profileImageSrc = e.target.result;
                updateCV();
            }
            reader.readAsDataURL(event.target.files[0]);
        }
    });

    // --- Download Logic ---
    const jpgBtn = document.getElementById('download-jpg-btn');
    const pdfBtn = document.getElementById('download-pdf-btn');

    jpgBtn.addEventListener('click', () => downloadCV('jpg'));
    pdfBtn.addEventListener('click', () => downloadCV('pdf'));

    function downloadCV(format) {
        loader.classList.remove('loader-hidden');
        const cvName = document.getElementById('name-input').value.trim() || 'CV';
        
        html2canvas(cvContainer, {
            scale: 2.5, // Increase scale for better quality
            useCORS: true
        }).then(canvas => {
            if (format === 'jpg') {
                const link = document.createElement('a');
                link.download = `${cvName}.jpg`;
                link.href = canvas.toDataURL('image/jpeg', 0.95); // Slightly better quality jpeg
                link.click();
                loader.classList.add('loader-hidden');
            } else if (format === 'pdf') {
                const imgData = canvas.toDataURL('image/png');
                const { jsPDF } = window.jspdf;
                
                const pdf = new jsPDF({
                    orientation: 'portrait',
                    unit: 'mm',
                    format: 'a4'
                });

                const pdfWidth = pdf.internal.pageSize.getWidth();
                const pdfHeight = pdf.internal.pageSize.getHeight();
                
                pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
                pdf.save(`${cvName}.pdf`);
                loader.classList.add('loader-hidden');
            }
        }).catch(err => {
            console.error("Download failed:", err);
            alert("Sorry, the download failed. Please try again.");
            loader.classList.add('loader-hidden');
        });
    }

    // --- Initial Setup and Event Listeners ---
    document.querySelectorAll('.cv-form input, .cv-form textarea, .cv-form select').forEach(input => {
        input.addEventListener('keyup', updateCV);
        input.addEventListener('change', updateCV);
    });
    
    switchTemplate('a');
});