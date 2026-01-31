    function saveToLocalStorage() {
 
    console.log("Checking current user...");
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
   
    if (!currentUser) {
        alert("Session Error: Please Login again to link this resume to your account.");
    
        return;
    }

 
    const name = document.getElementById('resName').value;
    const email = document.getElementById('resEmail').value;
    
    if (!name || !email) {
        alert("Please fill name and email!");
        return;
    }

    const newResume = {
        id: Date.now(),
        userEmail: currentUser.email, 
        name: name,
        email: email,
        phone: document.getElementById('resPhone').value,
        summary: document.getElementById('resSummary').value,
        education: document.getElementById('resEdu').value,
        experience: document.getElementById('resExp').value,
        skills: document.getElementById('resSkills').value
    };

    let resumes = JSON.parse(localStorage.getItem('resumes')) || [];
    resumes.push(newResume);
    localStorage.setItem('resumes', JSON.stringify(resumes));

    alert("Resume Saved!");
    window.location.href = 'dashboard.html';
}