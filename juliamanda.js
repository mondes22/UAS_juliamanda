function scrollToSection() {
    document.getElementById("service").scrollIntoView({
        behavior: "smooth"
    });
}
document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value;

    alert("Terima kasih " + nama + ", registrasi kamu berhasil! 💖");

    this.reset();
});
function toggleTheme() {
    document.body.classList.toggle("dark");
}

let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide() {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
    index = (index + 1) % slides.length;
}

setInterval(showSlide, 3000);