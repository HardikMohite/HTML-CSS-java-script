function login() {
    let u = document.getElementById("loginUser").value;
    let p = document.getElementById("loginPass").value;
    let msg = document.getElementById("loginMsg");

    if (u === "admin" && p === "1234") {
        msg.style.color = "green";
        msg.innerText = "Login Successful!";
    } else {
        msg.style.color = "red";
        msg.innerText = "Invalid username or password";
    }
}
