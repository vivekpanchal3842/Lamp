
const lamp = document.getElementById("lamp");
const switchBtn = document.getElementById("switch");
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

function toggleLamp() {
    document.body.classList.toggle("on");

    const isOn = document.body.classList.contains("on");

    switchBtn.textContent = isOn
        ? "TURN OFF LIGHT"
        : "TURN ON LIGHT";
}

switchBtn.addEventListener("click", toggleLamp);
lamp.addEventListener("click", toggleLamp);

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    message.textContent = "Welcome to GLOW! Login demo successful.";
});
