// --- Portfolio section logic ---
const portfolioList = document.getElementById('portfolio-list');
const portfolioModal = document.getElementById('portfolio-modal');
const portfolioForm = document.getElementById('portfolio-form');
const portfolioModalTitle = document.getElementById('portfolio-modal-title');
const addPortfolioBtn = document.getElementById('add-portfolio-btn');
const cancelPortfolioBtn = document.getElementById('cancel-portfolio');
let editingPortfolioIndex = null;
let portfolioData = [
    {
        title: 'E-commerce Mobile App Redesign',
        desc: 'Led UX redesign for a major retail app, resulting in 25% increase in user engagement.',
        link: 'www.example.com/project1'
    },
    {
        title: 'Healthcare Dashboard Design',
        desc: 'Designed an intuitive dashboard for healthcare providers to track patient metrics.',
        link: 'www.example.com/project2'
    }
];

function renderPortfolio() {
    portfolioList.innerHTML = '';
    portfolioData.forEach((item, idx) => {
        const el = document.createElement('div');
        el.className = 'portfolio-item';
        el.innerHTML = `
            <div class="item-header">
                <div class="item-title">${item.title}</div>
                <div class="item-actions">
                    <i class="fas fa-edit" data-action="edit" data-idx="${idx}"></i>
                    <i class="fas fa-trash" data-action="delete" data-idx="${idx}"></i>
                </div>
            </div>
            <div class="item-details">${item.desc}</div>
            <div class="item-details"><strong>Link:</strong> ${item.link}</div>
        `;
        portfolioList.appendChild(el);
    });
}

function openPortfolioModal(editIdx = null) {
    // Use the shared .hidden utility class used in the HTML to show/hide modals
    portfolioModal.classList.remove('hidden');
    if (editIdx !== null) {
        portfolioModalTitle.textContent = 'Edit Project';
        editingPortfolioIndex = editIdx;
        const item = portfolioData[editIdx];
        document.getElementById('portfolio-title').value = item.title;
        document.getElementById('portfolio-desc').value = item.desc;
        document.getElementById('portfolio-link').value = item.link;
    } else {
        portfolioModalTitle.textContent = 'Add Project';
        editingPortfolioIndex = null;
        portfolioForm.reset();
    }
}

function closePortfolioModal() {
    portfolioModal.classList.add('hidden');
}

portfolioList.addEventListener('click', function(e) {
    const actionEl = e.target.closest('[data-action]');
    if (!actionEl) return;
    const action = actionEl.getAttribute('data-action');
    const idx = Number(actionEl.getAttribute('data-idx'));
    if (action === 'edit') {
        openPortfolioModal(idx);
    } else if (action === 'delete') {
        portfolioData.splice(idx, 1);
        renderPortfolio();
    }
});

addPortfolioBtn.addEventListener('click', function() {
    openPortfolioModal();
});

cancelPortfolioBtn.addEventListener('click', function() {
    closePortfolioModal();
});

portfolioForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const title = document.getElementById('portfolio-title').value.trim();
    const desc = document.getElementById('portfolio-desc').value.trim();
    const link = document.getElementById('portfolio-link').value.trim();
    const obj = { title, desc, link };
    if (editingPortfolioIndex !== null) {
        portfolioData[editingPortfolioIndex] = obj;
    } else {
        portfolioData.unshift(obj);
    }
    renderPortfolio();
    closePortfolioModal();
});

// Initial render
renderPortfolio();
// --- Education section logic ---
const educationList = document.getElementById('education-list');
const educationModal = document.getElementById('education-modal');
const educationForm = document.getElementById('education-form');
const modalTitle = document.getElementById('modal-title');
const addEducationBtn = document.getElementById('add-education-btn');
const cancelEduBtn = document.getElementById('cancel-edu');
let editingIndex = null;
let educationData = [
    {
        degree: 'Master of Science in Computer Science',
        institution: 'Stanford University',
        years: '2018 - 2020',
        gpa: '3.8/4.0'
    },
    {
        degree: 'Bachelor of Engineering in Software Engineering',
        institution: 'University of Michigan',
        years: '2014 - 2018',
        gpa: '3.6/4.0'
    }
];

function renderEducation() {
    educationList.innerHTML = '';
    educationData.forEach((edu, idx) => {
        const item = document.createElement('div');
        item.className = 'education-item';
        item.innerHTML = `
            <div class="item-header">
                <div class="item-title">${edu.degree}</div>
                <div class="item-actions">
                    <i class="fas fa-edit" data-action="edit" data-idx="${idx}"></i>
                    <i class="fas fa-trash" data-action="delete" data-idx="${idx}"></i>
                </div>
            </div>
            <div class="item-details">${edu.institution} • ${edu.years}</div>
            <div class="item-details">GPA: ${edu.gpa}</div>
        `;
        educationList.appendChild(item);
    });
}

function openEducationModal(editIdx = null) {
    educationModal.classList.remove('hidden');
    if (editIdx !== null) {
        modalTitle.textContent = 'Edit Education';
        editingIndex = editIdx;
        const edu = educationData[editIdx];
        document.getElementById('edu-degree').value = edu.degree;
        document.getElementById('edu-institution').value = edu.institution;
        document.getElementById('edu-years').value = edu.years;
        document.getElementById('edu-gpa').value = edu.gpa;
    } else {
        modalTitle.textContent = 'Add Education';
        editingIndex = null;
        educationForm.reset();
    }
}

function closeEducationModal() {
    educationModal.classList.add('hidden');
}

educationList.addEventListener('click', function(e) {
    const actionEl = e.target.closest('[data-action]');
    if (!actionEl) return;
    const action = actionEl.getAttribute('data-action');
    const idx = Number(actionEl.getAttribute('data-idx'));
    if (action === 'edit') {
        openEducationModal(idx);
    } else if (action === 'delete') {
        educationData.splice(idx, 1);
        renderEducation();
    }
});

addEducationBtn.addEventListener('click', function() {
    openEducationModal();
});

cancelEduBtn.addEventListener('click', function() {
    closeEducationModal();
});

educationForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const degree = document.getElementById('edu-degree').value.trim();
    const institution = document.getElementById('edu-institution').value.trim();
    const years = document.getElementById('edu-years').value.trim();
    const gpa = document.getElementById('edu-gpa').value.trim();
    const eduObj = { degree, institution, years, gpa };
    if (editingIndex !== null) {
        educationData[editingIndex] = eduObj;
    } else {
        educationData.unshift(eduObj);
    }
    renderEducation();
    closeEducationModal();
});

// Initial render
renderEducation();
      // Show specific section and update progress
        function showSection(sectionNumber) {
            // Hide all sections
            document.querySelectorAll('.form-section').forEach(section => {
                section.classList.remove('active');
            });
            
            // Show the selected section
            document.getElementById(`section${sectionNumber}`).classList.add('active');
            
            // Update progress bar
            const progress = document.querySelector('.progress');
            progress.style.width = `${(sectionNumber / 4) * 100}%`;
            
            // Update step indicators
            document.querySelectorAll('.step').forEach((step, index) => {
                if (index < sectionNumber) {
                    step.classList.add('completed');
                    step.classList.remove('active');
                } else if (index === sectionNumber - 1) {
                    step.classList.add('active');
                    step.classList.remove('completed');
                } else {
                    step.classList.remove('active', 'completed');
                }
            });
            
            // Update left panel step indicator
            document.querySelector('.panel-footer p').textContent = `Step ${sectionNumber} of 4`;
        }
        
        // Handle profile photo upload
        document.getElementById('upload-trigger').addEventListener('click', function() {
            document.getElementById('profile-photo').click();
        });
        
        document.getElementById('profile-photo').addEventListener('change', function(e) {
            if (e.target.files && e.target.files[0]) {
                const reader = new FileReader();
                
                reader.onload = function(e) {
                    const preview = document.getElementById('profile-preview');
                    preview.src = e.target.result;
                    preview.style.display = 'block';
                    preview.parentElement.querySelector('i').style.display = 'none';
                }
                
                reader.readAsDataURL(e.target.files[0]);
            }
        });
        
        // Add skill functionality
        document.querySelector('.add-skill button').addEventListener('click', function() {
            const skillInput = document.querySelector('.add-skill input');
            const skillValue = skillInput.value.trim();
            
            if (skillValue) {
                const skillTag = document.createElement('div');
                skillTag.className = 'skill-tag';
                skillTag.innerHTML = `${skillValue} <i class="fas fa-times"></i>`;
                
                document.querySelector('.skill-tags').appendChild(skillTag);
                skillInput.value = '';
                
                // Add event listener to remove button
                skillTag.querySelector('i').addEventListener('click', function() {
                    skillTag.remove();
                });
            }
        });
        
        // Simulate profile completion
        function completeProfile() {
            alert('Profile completed successfully! You will be redirected to your dashboard.');
            // In a real application, you would submit the form and redirect
        }
        
        // Initialize skill tag remove functionality
        document.querySelectorAll('.skill-tag i').forEach(icon => {
            icon.addEventListener('click', function() {
                this.parentElement.remove();
            });
        });

        function showSection(sectionNumber) {
                document.querySelectorAll('.form-section').forEach(section => {
                    section.classList.remove('active');
                });
                document.getElementById(`section${sectionNumber}`).classList.add('active');
                // Progress bar
                const progress = document.querySelector('.progress');
                progress.style.width = `${(sectionNumber / 5) * 100}%`;
                // Step indicator
                document.querySelectorAll('.step').forEach((step, index) => {
                    if (index < sectionNumber) {
                        step.classList.add('completed');
                        step.classList.remove('active');
                    } else if (index === sectionNumber - 1) {
                        step.classList.add('active');
                        step.classList.remove('completed');
                    } else {
                        step.classList.remove('active', 'completed');
                    }
                });
                // Update left panel step indicator
                document.getElementById('step-indicator-text').textContent = `Step ${sectionNumber} of 5`;
            }
            // On page load, show first section and set indicator
            document.addEventListener('DOMContentLoaded', function() {
                showSection(1);
                
                // Hamburger menu functionality
                const hamburger = document.getElementById('hamburger-menu');
                const navMenu = document.getElementById('nav-menu');
                
                hamburger.addEventListener('click', function(e) {
                    e.stopPropagation();
                    navMenu.classList.toggle('show');
                });
                
                // Close menu when clicking outside
                document.addEventListener('click', function(e) {
                    if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
                        navMenu.classList.remove('show');
                    }
                });
                
                // Close menu when clicking a nav item
                navMenu.querySelectorAll('.nav-item').forEach(item => {
                    item.addEventListener('click', function() {
                        navMenu.classList.remove('show');
                    });
                });
            });