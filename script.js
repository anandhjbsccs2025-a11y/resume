const profileCard = document.getElementById("profileCard");
const resume = document.getElementById("resume");
const viewResume = document.getElementById("viewResume");
const printResume = document.getElementById("printResume");

viewResume.addEventListener("click", () => {
    profileCard.classList.add("hidden");
    resume.classList.add("visible");
    resume.setAttribute("aria-hidden", "false");
    window.scrollTo({ top: 0, behavior: "smooth" });
});

printResume.addEventListener("click", () => {
    window.print();
});
