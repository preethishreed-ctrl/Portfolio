document.querySelectorAll("a[href^='#']").forEach(link => {
  link.addEventListener("click", function(e) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href"))
          .scrollIntoView({ behavior: "smooth" });
  });
});
function downloadCV() {
  const link = document.createElement('a');
  link.href = "resume.pdf";
  link.download = "Preethishree_Resume.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}