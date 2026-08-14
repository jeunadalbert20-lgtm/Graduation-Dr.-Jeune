const translations = {
    fr: {
        heroTitle: "Cérémonie de Graduation",
        heroName: "Dr Lauryns Berson JEUNE",
        heroText:
        "J'ai l'immense plaisir de vous inviter à partager avec moi cette journée exceptionnelle marquant l'aboutissement de mon parcours en Médecine et l'obtention de mon diplôme de Docteur en Médecine.",
        heroButton:
        "Confirmer votre présence",
        aboutTitle:
        "Une étape importante",
        aboutText:
        "Après plusieurs années d'études, de sacrifices, de persévérance et de passion, ce rêve est enfin devenu réalité. Chaque étape de ce parcours a renforcé ma détermination jusqu'à l'obtention de mon diplôme de Docteur en Médecine.",
        galleryTitle:
        "Galerie",
        reservationTitle:
        "Confirmez votre présence"
    },
    en: {
        heroTitle:
        "Graduation Ceremony",
        heroName:
        "Dr Lauryns Berson JEUNE",
        heroText:
        "It is my great pleasure to invite you to celebrate with me this exceptional day marking the completion of my medical journey and the achievement of my Doctor of Medicine degree.",
        heroButton:
        "Confirm Your Attendance",
        aboutTitle:
        "An Important Milestone",
        aboutText:
        "After years of study, dedication, perseverance and passion, this dream has finally become reality. Every step of this journey strengthened my commitment until I earned my Doctor of Medicine degree.",
        galleryTitle:
        "Gallery",
        reservationTitle:
        "Confirm Your Attendance"
    }
};
function changeLanguage(lang){
    const text = translations[lang];
    const elements = {
        "hero-title": text.heroTitle,
        "hero-name": text.heroName,
        "hero-text": text.heroText,
        "hero-button": text.heroButton,
        "about-title": text.aboutTitle,
        "about-text": text.aboutText,
        "gallery-title": text.galleryTitle,
        "reservation-title": text.reservationTitle
    };
    Object.keys(elements).forEach(id=>{
        const element = document.getElementById(id);
        if(element){
            element.textContent = elements[id];
        }
    });
    localStorage.setItem("language", lang);
    document.querySelectorAll(".language-selector button")
    .forEach(btn=>{
        btn.classList.remove("active");
    });
    const activeBtn = document.getElementById(lang+"Btn");
    if(activeBtn){
        activeBtn.classList.add("active");
    }
}
const frBtn = document.getElementById("frBtn");
const enBtn = document.getElementById("enBtn");
if(frBtn){

    frBtn.onclick = ()=> changeLanguage("fr");
}
if(enBtn){

    enBtn.onclick = ()=> changeLanguage("en");
}
const savedLanguage =
localStorage.getItem("language") || "fr";
changeLanguage(savedLanguage);
const header = document.querySelector("header");
if(header){
window.addEventListener("scroll",()=>{
    if(window.scrollY > 60){
        header.classList.add("scrolled");
    }
    else{
        header.classList.remove("scrolled");
    }
});
}
const observer = new IntersectionObserver((entries)=>{
entries.forEach(entry=>{
    if(entry.isIntersecting){
        entry.target.classList.add("show");
    }
});
},{
    threshold:0.15
});
document.querySelectorAll(
"section, .card, .event-card"
)
.forEach(element=>{
    element.classList.add("hidden");
    observer.observe(element);
});
const form = document.querySelector("form");
if(form){
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    const name =
    form.querySelector("input[type='text']").value.trim();
    const email =
    form.querySelector("input[type='email']").value.trim();
    if(name === "" || email === ""){
        alert(
        "Veuillez remplir les champs obligatoires."
        );
        return;
    }
    alert(
    `Merci ${name} !\n\nVotre présence a été confirmée avec succès.`
    );
    form.reset();
});
}
const topButton =
document.createElement("button");
topButton.id="topButton";
topButton.innerHTML="↑";
document.body.appendChild(topButton);
window.addEventListener("scroll",()=>{
if(window.scrollY > 400){
    topButton.classList.add("show");
}
else{
    topButton.classList.remove("show");
}
});
topButton.onclick=()=>{
window.scrollTo({
    top:0,
    behavior:"smooth"
});
};
const footerText =
document.querySelector("footer p");
if(footerText){
footerText.innerHTML =
`© ${new Date().getFullYear()} Tous droits réservés`;
}