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