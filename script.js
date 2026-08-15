const form = document.getElementById("membershipForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const dob = document.getElementById("dob").value;
    const gender = document.getElementById("gender").value;
    const membership = document.getElementById("membership").value;
    const address = document.getElementById("address").value.trim();

    if (
        name === "" ||
        email === "" ||
        phone === "" ||
        dob === "" ||
        gender === "" ||
        membership === "" ||
        address === ""
    ) {
        successMessage.style.color = "red";
        successMessage.innerHTML = "Please fill in all the fields.";
        return;
    }

    successMessage.style.color = "green";
    successMessage.innerHTML =
        "✅ Registration successful! Welcome, " + name + ".";

    form.reset();
});