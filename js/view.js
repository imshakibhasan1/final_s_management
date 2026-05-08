// Function to display all records in the table
const showAllRecords = () => {
    let getData = JSON.parse(localStorage.getItem("records")) || {};
    let tBody = document.getElementById("t-body");
    tBody.innerHTML = ""; // Clear existing rows

    Object.keys(getData).forEach(key => {
        let record = getData[key];
        let row = `
            <tr>
                <td>${record.name}</td>
                <td>${record.email}</td>
                <td>${record.phone}</td>
            </tr>
        `;
        tBody.innerHTML += row;
    });
};

// Initial load
showAllRecords();

document.getElementById("get").addEventListener("click", () => {
    let getData = JSON.parse(localStorage.getItem("records")) || {};
    let key = document.getElementById("keyInput").value;

    if (getData[key]) {
        let record = getData[key];
        document.getElementById("putResult").innerText = 
            `Name: ${record.name} Email: ${record.email} Phone: ${record.phone}`;
    } else {
        document.getElementById("putResult").innerText = "No record found for this key!";
    }
});


