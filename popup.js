document.addEventListener('DOMContentLoaded', () => {
            fetch('schedule-popup.html') 
            .then((response) => response.text())
            .then((html) => {
                document.querySelector('.popup-container').innerHTML = html;

                attachPopupEvents();
            })
            .catch((err) => {
                console.error('error loading popup:', err);
            })
        })

        // In popup.js
document.addEventListener("click", function(e) {
  if (e.target.closest(".schedule-btn")) {
    const popup = document.querySelector(".popup");
    if (popup) {
      popup.style.display = "block";
    }
  }

  if (e.target.matches(".popup-close")) {
    document.querySelector(".popup").style.display = "none";
  }

  // Handle other close buttons (popup2-close, etc.)
});