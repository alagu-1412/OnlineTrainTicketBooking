//////////////////////////////////////////////////
// SECTION CONTROL
//////////////////////////////////////////////////

function showSignup() {
    document.getElementById("loginSection").classList.add("hidden");
    document.getElementById("signupSection").classList.remove("hidden");
}

function showLogin() {
    document.getElementById("signupSection").classList.add("hidden");
    document.getElementById("loginSection").classList.remove("hidden");
}

//////////////////////////////////////////////////
// SIGNUP
//////////////////////////////////////////////////

function signup() {

    const user = document.getElementById("signupUser").value.trim();
    const pass = document.getElementById("signupPass").value.trim();

    if (!user || !pass) {
        alert("⚠️ Fill all fields");
        return;
    }

    if (pass.length < 4) {
        alert("Password must be at least 4 characters");
        return;
    }

    localStorage.setItem("username", user);
    localStorage.setItem("password", pass);

    alert("✅ Signup successful!");
    showLogin();
}

//////////////////////////////////////////////////
// LOGIN
//////////////////////////////////////////////////

function login() {

    const user = document.getElementById("loginUser").value.trim();
    const pass = document.getElementById("loginPass").value.trim();

    const storedUser = localStorage.getItem("username");
    const storedPass = localStorage.getItem("password");

    if (user === storedUser && pass === storedPass) {

        alert("🎉 Login successful");

        document.getElementById("loginSection").classList.add("hidden");
        document.getElementById("bookingSection").classList.remove("hidden");

    } else {
        alert("❌ Invalid login");
    }
}

//////////////////////////////////////////////////
// GLOBAL SEAT VARIABLE
//////////////////////////////////////////////////

let selectedSeat = null;

//////////////////////////////////////////////////
// PAGE LOAD EVENTS
//////////////////////////////////////////////////

document.addEventListener("DOMContentLoaded", () => {

    //////////////////////////////
    // SEAT SELECTION
    //////////////////////////////
    document.querySelectorAll(".seat").forEach(seat => {

        seat.addEventListener("click", function () {

            if (this.classList.contains("booked")) {
                alert("❌ Seat already booked");
                return;
            }

            document.querySelectorAll(".seat")
                .forEach(s => s.classList.remove("selected"));

            this.classList.add("selected");

            selectedSeat = this.innerText;

            const seatText = document.getElementById("selectedSeatText");
            if (seatText) {
                seatText.innerText = "Selected Seat: " + selectedSeat;
            }
        });
    });

    //////////////////////////////
    // PAYMENT FORM
    //////////////////////////////
    const paymentForm = document.getElementById('paymentForm');

    if (paymentForm) {

        paymentForm.addEventListener('submit', function (e) {

            e.preventDefault();

            const cardName =
                document.getElementById('cardName').value;

            if (!cardName) {
                alert("Enter card name");
                return;
            }

            const btn = this.querySelector("button");
            btn.innerText = "Processing...";
            btn.disabled = true;

            setTimeout(() => {

                // Hide QR after payment
                document.getElementById("qrSection")
                    ?.classList.add("hidden");

                paymentForm.classList.add('hidden');

                const paymentConfirmation =
                    document.getElementById('paymentConfirmation');

                paymentConfirmation.classList.remove('hidden');

                const source = document.getElementById('source').value;
                const destination = document.getElementById('destination').value;
                const name = document.getElementById('name').value;
                const train = document.getElementById('train').value;
                const date = document.getElementById('date').value;

                paymentConfirmation.innerHTML = `
                    <h3>🎉 Payment Successful!</h3>
                    <p>Thank you, <strong>${cardName}</strong></p>
                    <hr>
                    <p><strong>From:</strong> ${source}</p>
                    <p><strong>To:</strong> ${destination}</p>
                    <p><strong>Passenger:</strong> ${name}</p>
                    <p><strong>Train:</strong> ${train}</p>
                    <p><strong>Date:</strong> ${date}</p>
                    <p><strong>Seat:</strong> ${selectedSeat}</p>
                    <p><strong>Status:</strong> Confirmed ✅</p>

                    <button onclick="downloadPDF()">
                        ⬇ Download Ticket PDF
                    </button>
                `;

            }, 1500);
        });
    }

});

//////////////////////////////////////////////////
// BOOK TICKET
//////////////////////////////////////////////////

function bookTicket() {

    if (!selectedSeat) {
        alert("⚠️ Please select a seat!");
        return;
    }

    const source = document.getElementById('source').value;
    const destination = document.getElementById('destination').value;
    const train = document.getElementById('train').value;
    const date = document.getElementById('date').value;
    const name = document.getElementById('name').value;
    const age = document.getElementById('age').value;
    const travelClass = document.getElementById('class').value;

    if (!source || !destination || !date || !name || !age) {
        alert('⚠️ Please fill all details!');
        return;
    }

    if (source === destination) {
        alert("Source & Destination same!");
        return;
    }

    document.getElementById('confirmation').innerHTML = `
        <p><strong>From:</strong> ${source}</p>
        <p><strong>To:</strong> ${destination}</p>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Age:</strong> ${age}</p>
        <p><strong>Train:</strong> ${train}</p>
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Class:</strong> ${travelClass}</p>
        <p><strong>Seat:</strong> ${selectedSeat}</p>
    `;

    document.getElementById('bookingSection').classList.add('hidden');
    document.getElementById('confirmationSection').classList.remove('hidden');
}

//////////////////////////////////////////////////
// SHOW PAYMENT
//////////////////////////////////////////////////

function showPayment() {
    document.getElementById('confirmationSection').classList.add('hidden');
    document.getElementById('paymentSection').classList.remove('hidden');
}

//////////////////////////////////////////////////
// PDF DOWNLOAD (IRCTC STYLE)
//////////////////////////////////////////////////

function downloadPDF(){

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    const source = document.getElementById('source').value;
    const destination = document.getElementById('destination').value;
    const name = document.getElementById('name').value;
    const age = document.getElementById('age').value;
    const train = document.getElementById('train').value;
    const date = document.getElementById('date').value;
    const travelClass = document.getElementById('class').value;

    const pnr = Math.floor(1000000000 + Math.random()*9000000000);

    // Header
    doc.setFillColor(0,102,204);
    doc.rect(0,0,210,25,"F");

    doc.setTextColor(255,255,255);
    doc.setFontSize(18);
    doc.text("INDIAN RAILWAYS E-TICKET",45,15);

    doc.setTextColor(0,0,0);

    doc.setFontSize(14);
    doc.text("PNR: "+pnr,20,40);

    doc.setFontSize(12);
    doc.text("Passenger: "+name,20,60);
    doc.text("Age: "+age,20,70);
    doc.text("From: "+source,20,80);
    doc.text("To: "+destination,20,90);
    doc.text("Train: "+train,20,100);
    doc.text("Date: "+date,20,110);
    doc.text("Class: "+travelClass,20,120);
    doc.text("Seat: "+selectedSeat,20,130);
    doc.text("Status: CONFIRMED",20,150);

    doc.save("IRCTC_E_Ticket.pdf");
}
