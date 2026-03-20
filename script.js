
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const links = document.querySelectorAll(".mobile-link");

  menuBtn.addEventListener("click", () => {
    if (mobileMenu.classList.contains("max-h-0")) {
      mobileMenu.classList.remove("max-h-0");
      mobileMenu.classList.add("max-h-[500px]");
    } else {
      mobileMenu.classList.add("max-h-0");
      mobileMenu.classList.remove("max-h-[500px]");
    }
  });

  links.forEach(link => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("max-h-0");
      mobileMenu.classList.remove("max-h-[500px]");
    });
  });