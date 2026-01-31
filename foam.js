
function saveToLocalStorage() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
        alert("Session expired! Please login again.");
        window.location.href = 'login.html';
        return;
    }

    const name = document.getElementById('resName').value;
    const email = document.getElementById('resEmail').value;
    const phone = document.getElementById('resPhone').value;
    const summary = document.getElementById('resSummary').value;
    const education = document.getElementById('resEdu').value;
    const experience = document.getElementById('resExp').value;
    const skills = document.getElementById('resSkills').value;
    const languages = document.getElementById('resLanguages')?.value || "";

    if (!name || !email) {
        alert("Full Name and Email are required!");
        return;
    }

    const newResume = {
        id: Date.now(),
        userEmail: currentUser.email, 
        name, email, phone, summary, education, experience, skills, languages
    };

  
    let resumes = JSON.parse(localStorage.getItem('resumes')) || [];
    resumes.push(newResume);
    localStorage.setItem('resumes', JSON.stringify(resumes));

    alert("Resume Saved Successfully!");

 
    addPreviewCard(newResume);

    
}


function addPreviewCard(resume) {
    const container = document.getElementById('previewContainer');

    const card = document.createElement('div');
    card.className = "bg-white p-4 rounded-xl shadow flex justify-between items-center";

    card.innerHTML = `
        <div>
            <h3 class="font-bold text-lg">${resume.name}</h3>
            <p class="text-gray-500">${resume.email}</p>
        </div>
        <div class="flex gap-2">
            <a href="resume-preview.html?id=${resume.id}" class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Preview</a>
            <button class="px-4 py-2 bg-yellow-400 text-white rounded hover:bg-yellow-500" onclick="editResumeFoam(${resume.id})">Edit</button>
            <button class="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600" onclick="deleteResumeFoam(${resume.id}, this)">Delete</button>
        </div>
    `;

    container.appendChild(card);
}


function editResumeFoam(id) {
    window.location.href = "resume-foam.html?edit=" + id;
}


function deleteResumeFoam(id, btn) {
    if (confirm("Are you sure you want to delete this resume?")) {
        let resumes = JSON.parse(localStorage.getItem('resumes')) || [];
        resumes = resumes.filter(r => r.id !== id);
        localStorage.setItem('resumes', JSON.stringify(resumes));
        btn.closest('div.bg-white').remove();
    }
}
