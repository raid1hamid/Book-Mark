const inputs =Array.from(document.querySelectorAll(".form-control"));
const bookMarkForm = document.querySelector(".bookMarkForm");

let sites =JSON.parse(localStorage.getItem("sites") || []);


bookMarkForm.addEventListener("submit",(e)=>{ //set data
e.preventDefault();

const site = {
sitename:inputs[0].value,
siteurl:inputs[1].value,
siteemail:inputs[2].value,
sitepass:inputs[3].value

}
sites.push(site);
localStorage.setItem("sites",JSON.stringify(sites));
bookMarkForm.reset();
});


const dispalySies = ()=>{    //get data
const result = sites.map( (t)=> {   //استخدمت ماب عشان التعديل على القيم
return `<tr>
<td>${t.sitename}</td>
<td>${t.siteurl}</td>
<td>${t.siteemail}</td>
<td>${t.sitepass}</td>
</tr>`
})

document.querySelector(".sites_data").innerHTML=result;


}                        
dispalySies();

console.log(sites);