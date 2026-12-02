
"use strict";

// LOAD SAVED TICKETS
let tickets = [];

try {
    tickets = JSON.parse(localStorage.getItem("tickets") || "[]");

    if (!Array.isArray(tickets)) {
        tickets = [];
    }
} catch (error) {
    tickets = [];
}

const form = document.getElementById("ticketForm");

// SAVE TICKETS
function saveTickets() {
    try {
        localStorage.setItem("tickets", JSON.stringify(tickets));
    } catch (error) {
        alert("Unable to save tickets. Check your browser storage.");
    }
}

// SUBMIT TICKET
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const problem = document.getElementById("problem").value.trim();
    const priority = document.getElementById("priority").value;

    if (!username || !problem) {
        alert("Please complete all fields.");
        return;
    }

    const newTicket = {
        id: Date.now(),
        username: username,
        problem: problem,
        priority: priority,
        status: "Pending"
    };

    tickets.push(newTicket);

    saveTickets();

    form.reset();

    displayTickets();

    alert("Ticket submitted successfully!");
});

// DISPLAY TICKETS
function displayTickets() {

    const list = document.getElementById("ticketList");

    list.innerHTML = "";

    if (tickets.length === 0) {
        list.innerHTML = '<p class="empty">No tickets available.</p>';
    }

    tickets.forEach(function(ticket) {

        const item = document.createElement("div");
        item.className = "ticket";

        // TICKET TITLE
        const title = document.createElement("h3");
        title.textContent = "Ticket #" + ticket.id;
        item.appendChild(title);

        // TICKET INFORMATION
        function addInfo(label, value) {
            const p = document.createElement("p");
            p.textContent = label + ": " + value;
            item.appendChild(p);
        }

        addInfo("Name", ticket.username);
        addInfo("Problem", ticket.problem);
        addInfo("Priority", ticket.priority);
        addInfo("Status", ticket.status);

        // STATUS MESSAGE
        const message = document.createElement("p");

        if (ticket.status === "Pending") {

            message.textContent = "Waiting for someone to work on this ticket.";
            message.className = "status-pending";
            item.appendChild(message);

            const startButton = document.createElement("button");
            startButton.textContent = "Start Working";
            startButton.onclick = function() {
                startWorking(ticket.id);
            };

            item.appendChild(startButton);

        } else if (ticket.status === "In Progress") {

            message.textContent = "Someone is currently working on this ticket.";
            message.className = "status-progress";
            item.appendChild(message);

            const resolveButton = document.createElement("button");
            resolveButton.textContent = "Mark as Resolved";
            resolveButton.className = "resolve";

            resolveButton.onclick = function() {
                resolveTicket(ticket.id);
            };

            item.appendChild(resolveButton);

        } else if (ticket.status === "Resolved") {

            message.textContent = "Problem successfully resolved!";
            message.className = "status-resolved";
            item.appendChild(message);
        }

        // DELETE BUTTON
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete Ticket";
        deleteButton.className = "delete";

        deleteButton.onclick = function() {
            deleteTicket(ticket.id);
        };

        item.appendChild(deleteButton);

        list.appendChild(item);
    });

    // UPDATE STATISTICS
    document.getElementById("total").textContent = tickets.length;

    document.getElementById("pending").textContent =
        tickets.filter(t => t.status === "Pending").length;

    document.getElementById("inProgress").textContent =
        tickets.filter(t => t.status === "In Progress").length;

    document.getElementById("resolved").textContent =
        tickets.filter(t => t.status === "Resolved").length;
}

// START WORKING
function startWorking(id) {

    tickets = tickets.map(function(ticket) {

        if (ticket.id === id) {
            ticket.status = "In Progress";
        }

        return ticket;
    });

    saveTickets();
    displayTickets();
}

// RESOLVE TICKET
function resolveTicket(id) {

    tickets = tickets.map(function(ticket) {

        if (ticket.id === id) {
            ticket.status = "Resolved";
        }

        return ticket;
    });

    saveTickets();
    displayTickets();

    alert("Ticket successfully resolved!");
}

// DELETE TICKET
function deleteTicket(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this ticket?"
    );

    if (!confirmDelete) {
        return;
    }

    tickets = tickets.filter(function(ticket) {
        return ticket.id !== id;
    });

    saveTickets();
    displayTickets();
}

// LOAD TICKETS WHEN OPENING WEBSITE
displayTickets();
