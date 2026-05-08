
// Part 1 add values into a local storage 
document.getElementById('add').addEventListener("click", () => {
    let name = document.getElementById("nameInput").value;
    let email = document.getElementById("emailInput").value;
    let phone = document.getElementById("phoneInput").value;
    let key = document.getElementById("key").value;

    let students = JSON.parse(localStorage.getItem("records")) || {};
    let record = {
        name: name,
        email: email,
        phone: phone
    };
    students[key] = record;


    localStorage.setItem("records", JSON.stringify(students));
    alert("Record added successfully");

    // Reset input fields
    document.getElementById("nameInput").value = "";
    document.getElementById("emailInput").value = "";
    document.getElementById("phoneInput").value = "";
    document.getElementById("key").value = "";
});

