document.addEventListener('DOMContentLoaded', () => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));

    if (!currentUser) {
        window.location.href = 'login.html';
        return;
    }


    displayUserResumes();
});


function displayUserResumes() {
    const resumes = JSON.parse(localStorage.getItem('resumes')) || [];
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
     const userResumes = resumes.filter(res => res.userId === currentUser.email);
    
      const container = document.getElementById('templates'); 
    
    if (userResumes.length === 0) {
         container.innerHTML += `
            <div class="text-center py-10">
                <p class="text-slate-500">Aap ne abhi tak koi resume nahi banayi.</p>
                <a href="resume-foam.html" class="text-indigo-600 font-bold">Pehli Resume Banayein</a>
            </div>`;
        return;
    }

    let resumeHTML = `<div class="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 mt-10">`;
    
    userResumes.forEach(res => {
        resumeHTML += `
            <div class="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 group">
                <h3 class="text-xl font-bold mb-2 text-slate-800">${res.name}</h3>
                <p class="text-sm text-slate-500 mb-4">${res.email}</p>
                <div class="flex gap-3">
                    <a href="resume-preview.html?id=${res.id}" class="text-xs bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">View</a>
                    <button onclick="deleteResume(${res.id})" class="text-xs bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100 transition">Delete</button>
                </div>
            </div>`;
    });

    resumeHTML += `</div>`;
    container.innerHTML += resumeHTML;
}


function deleteResume(id) {
    if (confirm("Kya aap waqai ye resume delete karna chahte hain?")) {
        let resumes = JSON.parse(localStorage.getItem('resumes')) || [];
      
        resumes = resumes.filter(res => res.id !== id);
        localStorage.setItem('resumes', JSON.stringify(resumes));
        
     
        location.reload();
    }
}


function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

function toggleMenu() {
    var menu = document.getElementById("mobileMenu");
    menu.classList.toggle("hidden");
}
document.getElementById("menuToggle").onclick = toggleMenu;

const currentUser = JSON.parse(localStorage.getItem("currentUser"));


let resumes = JSON.parse(localStorage.getItem("resumes")) || [];
resumes = resumes.filter(r => r.userEmail === currentUser.email);


const list = document.getElementById("resumeList");

resumes.forEach(resume => {
  const card = document.createElement("div");
  card.className = "bg-white p-6 rounded-2xl shadow-lg flex justify-between items-center";

  card.innerHTML = `
    <div>
      <h3 class="text-xl font-bold">${resume.name}</h3>
      <p class="text-slate-500">${resume.email}</p>
    </div>
    <div class="flex gap-2">
      <a href="resume-preview.html?id=${resume.id}" class="bg-indigo-600 text-white px-4 py-2 rounded-xl shadow hover:bg-indigo-700">Preview</a>
      <a href="resume-foam.html?edit=${resume.id}" class="bg-yellow-400 text-white px-4 py-2 rounded-xl shadow hover:bg-yellow-500">Edit</a>
      <button onclick="deleteResume(${resume.id})" class="bg-red-500 text-white px-4 py-2 rounded-xl shadow hover:bg-red-600">Delete</button>
    </div>
  `;

  list.appendChild(card);
});


function deleteResume(id){
    if(confirm("Are you sure to delete this resume?")){
        let resumes = JSON.parse(localStorage.getItem("resumes")) || [];
        resumes = resumes.filter(r => r.id != id);
        localStorage.setItem("resumes", JSON.stringify(resumes));
        location.reload();
    }
}
