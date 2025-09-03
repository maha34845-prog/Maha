function showMessage() {
  alert("Thanks for reaching out! 🚀 I’ll get back to you soon.");
}


document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    
    document.querySelectorAll("nav a").forEach(nav => nav.classList.remove("active"));


    this.classList.add("active");
    
    document.querySelectorAll("section").forEach(sec => {
      sec.style.display = "none";
    });
    
    let target = this.getAttribute("href");
    document.querySelector(target).style.display = "block";
  });
});

window.onload = () => {
  document.querySelectorAll("section").forEach(sec => {
    sec.style.display = "none";
  });
  document.querySelector("#about").style.display = "block";
  document.querySelector('nav a[href="#about"]').classList.add("active");
};