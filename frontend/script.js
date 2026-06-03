fetch("http://localhost:5000/projects")
.then(res=>res.json())
.then(data=>{
let div=document.getElementById("projects");

data.forEach(project=>{
div.innerHTML += `
<h3>${project.title}</h3>
<p>${project.description}</p>
`;
});
});