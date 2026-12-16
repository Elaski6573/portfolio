const projectsSection = document.getElementById('projects');
const projectViewer = document.getElementById('projectViewer');
const contributingViewer = document.getElementById('contributingViewer');
const projectTabs = document.querySelectorAll('.project-tab');
const prevProjectBtn = document.getElementById('prevProjectBtn');
const nextProjectBtn = document.getElementById('nextProjectBtn');

let currentProjectIndex = 0;

function renderMarkdown(markdown) {
    if (window.marked && typeof window.marked.parse === 'function') {
        projectViewer.innerHTML = window.marked.parse(markdown);
    } else {
        projectViewer.textContent = markdown;
    }
}

async function loadProject(index) {
    if (!projectViewer || projectTabs.length === 0) return;

    currentProjectIndex = (index + projectTabs.length) % projectTabs.length;

    projectTabs.forEach((tab, idx) => {
        tab.classList.toggle('active', idx === currentProjectIndex);
    });

    const docPath = projectTabs[currentProjectIndex].dataset.doc;

    if (!docPath) {
        projectViewer.hidden = true;
        if (contributingViewer) {
            contributingViewer.hidden = false;
        }
    } else {
        if (contributingViewer) {
            contributingViewer.hidden = true;
        }
        projectViewer.hidden = false;

        try {
            const response = await fetch(docPath);
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            const markdown = await response.text();
            renderMarkdown(markdown);
        } catch (error) {
            projectViewer.innerHTML = '<p>프로젝트 문서를 불러오지 못했습니다.</p>';
        }
    }

    if (projectsSection) {
        projectsSection.scrollTop = 0;
    }
}

projectTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
        loadProject(idx);
    });
});

if (prevProjectBtn) {
    prevProjectBtn.addEventListener('click', () => {
        loadProject(currentProjectIndex - 1);
    });
}

if (nextProjectBtn) {
    nextProjectBtn.addEventListener('click', () => {
        loadProject(currentProjectIndex + 1);
    });
}

loadProject(0);
