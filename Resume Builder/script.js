// Basic fields
let fields = ['name','phone','email','address','objective','languages'];

fields.forEach(id=>{
  let input = document.getElementById(id);
  let preview = document.getElementById('preview-'+id);
  if(!input||!preview) return;
  let fallback = preview.innerText;
  input.addEventListener('input', e=>{
    preview.innerText = e.target.value.trim() || fallback;
  });
});

// Profile photo
let photoInput = document.getElementById('photo');
let photoDiv = document.getElementById('preview-photo');

photoInput.addEventListener('change', e=>{
  let file = e.target.files[0];
  if(file){
    let reader = new FileReader();
    reader.onload = ()=> {
      photoDiv.style.background = `center/cover no-repeat url(${reader.result})`;
      photoDiv.style.setProperty('--content',"''");
    };
    reader.readAsDataURL(file);
  } else {
    photoDiv.style.background = '';
    photoDiv.style.setProperty('--content','Your Photo');
  }
});

// Optional Sections Manager
function setupListManager(inputId, btnId, listId, previewId, max=20, optional=true){
  let input = document.getElementById(inputId),
      addBtn = document.getElementById(btnId),
      list = document.getElementById(listId),
      preview = document.getElementById(previewId),
      previewBox = preview.closest('.box');

  let updatePreview = () => {
    preview.innerHTML = "";
    let items = [...list.querySelectorAll("span")];
    items.forEach(span=>{
      let li = document.createElement("li");
      li.textContent = span.textContent;
      preview.appendChild(li);
    });
    if(optional) previewBox.style.display = items.length ? "block" : "none";
  };

  let createItem = (text)=>{
    let li = document.createElement("li");
    let span = document.createElement("span");
    span.textContent = text;

    let editBtn = document.createElement("button");
    editBtn.innerHTML = '<i class="fas fa-edit"></i>';
    editBtn.onclick = ()=>{
      let box = li.querySelector("input");
      if(!box){
        box = document.createElement("input");
        box.type="text";
        box.value = span.textContent;
        li.insertBefore(box,span);
        span.style.display="none";
        editBtn.innerHTML = '<i class="fas fa-check"></i>';
        box.focus();
        box.addEventListener("keydown", e=>{ if(e.key==="Enter") editBtn.click(); });
      } else {
        if(box.value.trim()) span.textContent = box.value.trim();
        box.remove();
        span.style.display="inline";
        editBtn.innerHTML='<i class="fas fa-edit"></i>';
        updatePreview();
      }
    };

    let delBtn = document.createElement("button");
    delBtn.innerHTML='<i class="fas fa-trash"></i>';
    delBtn.onclick=()=>{ li.remove(); updatePreview(); };

    li.append(span, editBtn, delBtn);
    return li;
  };

  addBtn.addEventListener('click', ()=>{
    let val = input.value.trim();
    if(!val || list.children.length>=max) return;
    list.appendChild(createItem(val));
    updatePreview();
    input.value='';
  });

  input.addEventListener('keydown', e=>{
    if(e.key==='Enter'){ e.preventDefault(); addBtn.click(); }
  });

  updatePreview();
}

// Skills (mandatory)
setupListManager('skill-input','add-skill','skill-list','preview-skills',20,false);

// Certifications & Achievements (optional)
setupListManager('certification-input','add-certification','certification-list','preview-certifications',10,true);
setupListManager('achievement-input','add-achievement','achievement-list','preview-achievements',10,true);

// Experience (optional)
let experienceInput = document.getElementById('experience');
let previewExperience = document.getElementById('preview-experience');
let experienceBox = document.getElementById('experience-box');

experienceInput.addEventListener('input', e=>{
  let val = e.target.value.trim();
  previewExperience.innerText = val || "Your experience details...";
  experienceBox.style.display = val ? "block" : "none";
});
experienceBox.style.display = experienceInput.value.trim() ? "block" : "none";

// Projects (mandatory)
let projectTitle = document.getElementById('project-title');
let projectDesc = document.getElementById('project-desc');
let projectBtn = document.getElementById('add-project');
let projectList = document.getElementById('project-list');
let previewProjects = document.getElementById('preview-projects');
let previewProjectBox = previewProjects.closest('.box');

function updateProjectPreview(){
  previewProjects.innerHTML='';
  [...projectList.querySelectorAll('li')].forEach(li=>{
    let title = li.querySelector('.proj-title')?.textContent || '';
    let desc = li.querySelector('.proj-desc')?.textContent || '';
    let item = document.createElement('li');
    item.innerHTML = `<strong>${title}</strong><br><span>${desc}</span>`;
    previewProjects.appendChild(item);
  });
  previewProjectBox.style.display="block";
}

projectBtn.addEventListener('click', ()=>{
  if(!projectTitle.value.trim() || !projectDesc.value.trim()) return;
  if(projectList.children.length>=5) return;

  let li = document.createElement('li');
  li.innerHTML = `
    <span class="proj-title">${projectTitle.value.trim()}</span>
    <br>
    <span class="proj-desc">${projectDesc.value.trim()}</span>
    <button class="edit-btn"><i class="fas fa-edit"></i></button>
    <button class="del-btn"><i class="fas fa-trash"></i></button>
  `;

  li.querySelector('.edit-btn').onclick=()=>{
    projectTitle.value = li.querySelector('.proj-title').textContent;
    projectDesc.value = li.querySelector('.proj-desc').textContent;
    li.remove();
    updateProjectPreview();
  };

  li.querySelector('.del-btn').onclick=()=>{
    li.remove();
    updateProjectPreview();
  };

  projectList.appendChild(li);
  projectTitle.value='';
  projectDesc.value='';
  updateProjectPreview();
});

// Education Manager (mandatory)
let eduInstitute = document.getElementById('edu-institute');
let eduDegree = document.getElementById('edu-degree');
let eduYear = document.getElementById('edu-year');
let eduCGPA = document.getElementById('edu-cgpa');
let eduBtn = document.getElementById('add-education');
let eduList = document.getElementById('education-list');
let previewEdu = document.getElementById('preview-education');

function updateEducationPreview(){
  previewEdu.innerHTML='';
  [...eduList.querySelectorAll('li')].forEach(li=>{
    let inst = li.querySelector('.edu-institute').textContent;
    let deg = li.querySelector('.edu-degree').textContent;
    let year = li.querySelector('.edu-year').textContent;
    let cgpa = li.querySelector('.edu-cgpa').textContent;
    let item = document.createElement('div');
    item.innerHTML = `<strong>${inst}</strong><br>${deg}<br>${year}<br>${cgpa}`;
    previewEdu.appendChild(item);
  });
}

eduBtn.addEventListener('click', ()=>{
  if(!eduInstitute.value.trim() || !eduDegree.value.trim() || !eduYear.value.trim() || !eduCGPA.value.trim()) return;

  let li = document.createElement('li');
  li.innerHTML = `
    <span class="edu-institute">${eduInstitute.value.trim()}</span> |
    <span class="edu-degree">${eduDegree.value.trim()}</span> |
    <span class="edu-year">${eduYear.value.trim()}</span> |
    <span class="edu-cgpa">${eduCGPA.value.trim()}</span>
    <button class="edit-btn"><i class="fas fa-edit"></i></button>
    <button class="del-btn"><i class="fas fa-trash"></i></button>
  `;

  li.querySelector('.edit-btn').onclick=()=>{
    eduInstitute.value = li.querySelector('.edu-institute').textContent;
    eduDegree.value = li.querySelector('.edu-degree').textContent;
    eduYear.value = li.querySelector('.edu-year').textContent;
    eduCGPA.value = li.querySelector('.edu-cgpa').textContent;
    li.remove();
    updateEducationPreview();
  };

  li.querySelector('.del-btn').onclick=()=>{
    li.remove();
    updateEducationPreview();
  };

  eduList.appendChild(li);
  eduInstitute.value='';
  eduDegree.value='';
  eduYear.value='';
  eduCGPA.value='';
  updateEducationPreview();
});

// PDF Download
document.querySelector('#downloadPdf').addEventListener('click', ()=>{
  let resume = document.getElementById('resume');
  html2pdf().set({
    filename:'resume.pdf',
    image:{type:'jpeg',quality:.95},
    html2canvas:{scale:3,useCORS:true,backgroundColor:'#fff'},
    jsPDF:{unit:'in',format:'a4',orientation:'portrait'}
  }).from(resume).save();
});

// Dark/Light Mode
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', ()=>{
  document.body.classList.toggle('dark-mode');
  themeToggle.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});
