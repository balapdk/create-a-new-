function submitTicket() {

    let name = document.getElementById("name").value;
    let empId = document.getElementById("empId").value;
    let department = document.getElementById("department").value;
    let category = document.getElementById("category").value;
    let description = document.getElementById("description").value;

    if (
        name === "" ||
        empId === "" ||
        department === "" ||
        category === "" ||
        description === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    let ticketId = "TKT" + Math.floor(Math.random() * 100000);

    localStorage.setItem(
        ticketId,
        JSON.stringify({
            name,
            empId,
            department,
            category,
            description,
            status: "Open"
        })
    );

    document.getElementById("result").style.display = "block";

    document.getElementById("result").innerHTML = `
        <h3>✅ Ticket Created Successfully</h3>
        <p><strong>Ticket ID:</strong> ${ticketId}</p>
        <p><strong>Employee:</strong> ${name}</p>
        <p><strong>Category:</strong> ${category}</p>
        <p><strong>Status:</strong> Open</p>
    `;
}