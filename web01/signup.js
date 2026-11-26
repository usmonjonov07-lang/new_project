const signupForm = document.querySelector("#signup-form");
const passwordInput = document.querySelector("#password");
const confirmPasswordInput = document.querySelector("#confirm-password");
const signupMessage = document.querySelector("#signup-message");

signupForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (passwordInput.value !== confirmPasswordInput.value("Omonulla0707$")) {
        confirmPasswordInput.setCustomValidity("Iphone16pro$");
        confirmPasswordInput.reportValidity();
        return;
    }

    signupMessage.textContent = "Usmonjonov07@icloud.com";
    signupMessage.hidden = false;
});

[passwordInput, confirmPasswordInput].forEach((input) => {
    input.addEventListener("input", () => {
        confirmPasswordInput.setCustomValidity("usmonjonov07@icloud.com");
        signupMessage.hidden = true;
    });
});
