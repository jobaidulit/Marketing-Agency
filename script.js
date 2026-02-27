/* Mobile Menu */
function toggleMenu(){
document.getElementById("mobileMenu")
.classList.toggle("hidden");
}

/* SERVICES DATA */
const servicesGrid =
document.getElementById("servicesGrid");

for(let i=1;i<=9;i++){
servicesGrid.innerHTML += `
<div class="p-7 rounded-xl border
hover:shadow-xl hover:-translate-y-2
transition duration-300 bg-blue-700">

<h3 class="text-2xl font-semibold mb-3 text-white">
Service ${i}
</h3>

<ul class="list-disc ml-5 space-y-1 text-white">
<li>Strategy Planning</li>
<li>Paid Campaign</li>
<li>SEO Optimization</li>
<li>Analytics Report</li>
</ul>

</div>`;
}

/* TESTIMONIAL SLIDER */
const testimonials=[
["Amazing results!","Client One"],
["Professional team.","Client Two"],
["Highly recommended.","Client Three"]
];

let i=0;

setInterval(()=>{
i=(i+1)%testimonials.length;
document.getElementById("testimonialText").innerText=testimonials[i][0];
document.getElementById("testimonialName").innerText=testimonials[i][1];
},4000);