document.addEventListener("DOMContentLoaded", function () {
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const mainNav = document.getElementById("main-nav");

    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener("click", function () {
            mainNav.classList.toggle("active");
        });
    }

    const form = document.getElementById("iletisimFormu");
    
    if (form) {
        const adSoyad = document.getElementById("adSoyad");
        const mesaj = document.getElementById("mesaj");
        const nameError = document.getElementById("nameError");
        const messageError = document.getElementById("messageError");
        const successMessage = document.getElementById("successMessage");

      
        if (nameError) nameError.style.display = "none";
        if (messageError) messageError.style.display = "none";
        if (successMessage) successMessage.style.display = "none";

        form.addEventListener("submit", function (event) {
            // Formun sayfayı yenilemesini engelle
            event.preventDefault();

            let isValid = true;

          
            if (adSoyad && adSoyad.value.trim() === "") {
                if (nameError) {
                    nameError.style.display = "block";
                    nameError.style.color = "#e50000";
                    nameError.style.fontSize = "13px";
                    nameError.style.marginTop = "5px";
                }
                isValid = false;
            } else {
                if (nameError) nameError.style.display = "none";
            }

            if (mesaj && mesaj.value.trim() === "") {
                if (messageError) {
                    messageError.style.display = "block";
                    messageError.style.color = "#e50000";
                    messageError.style.fontSize = "13px";
                    messageError.style.marginTop = "5px";
                }
                isValid = false;
            } else {
                if (messageError) messageError.style.display = "none";
            }

         
            if (isValid) {
                if (successMessage) {
                    successMessage.style.display = "block";
                    successMessage.style.backgroundColor = "#d4edda";
                    successMessage.style.color = "#155724";
                    successMessage.style.padding = "12px";
                    successMessage.style.marginTop = "20px";
                    successMessage.style.borderRadius = "8px";
                    successMessage.style.textAlign = "center";
                    successMessage.style.fontWeight = "600";
                    successMessage.style.border = "1px solid #c3e6cb";
                }

                form.reset();

             
                setTimeout(function () {
                    if (successMessage) successMessage.style.display = "none";
                }, 4000);
            }
        });
    }
});