const profileCard = document.getElementById("profileCard");
const resume = document.getElementById("resume");
const viewResume = document.getElementById("viewResume");
const printResume = document.getElementById("printResume");
const backToProfile = document.getElementById("backToProfile");

viewResume.addEventListener("click", () => {
    profileCard.classList.add("hidden");
    resume.classList.add("visible");
    resume.setAttribute("aria-hidden", "false");
    window.scrollTo({ top: 0, behavior: "smooth" });
});

printResume.addEventListener("click", () => {
    window.print();
});

backToProfile.addEventListener("click", () => {
    resume.classList.remove("visible");
    resume.setAttribute("aria-hidden", "true");
    profileCard.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
});
