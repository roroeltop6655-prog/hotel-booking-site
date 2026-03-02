document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("bookingForm");
    const tableBody = document.getElementById("bookingsTableBody");

    // تحميل الحجوزات القديمة
    let bookings = JSON.parse(localStorage.getItem("hotelBookings")) || [];
    renderTable();

    // توليد رقم حجز متسلسل آمن
    function generateBookingID() {
        if (bookings.length === 0) return 1;
        return Math.max(...bookings.map(b => b.id)) + 1;
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const reader = new FileReader();
        const file = document.getElementById("imageUpload").files[0];

        if (file) {
            reader.readAsDataURL(file);
            reader.onload = function () {
                saveBooking(reader.result);
            };
        } else {
            saveBooking("");
        }
    });

    function saveBooking(imageData) {

        const booking = {
            id: generateBookingID(),
            fullName: document.getElementById("fullName").value,
            address: document.getElementById("address").value,
            profession: document.getElementById("profession").value,
            company: document.getElementById("company").value,
            nationality: document.getElementById("nationality").value,
            passport: document.getElementById("passport").value,
            passportIssue: document.getElementById("passportIssue").value,
            dob: document.getElementById("dob").value,
            visaValid: document.getElementById("visaValid").value,
            entryPort: document.getElementById("entryPort").value,
            nextDestination: document.getElementById("nextDestination").value,
            roomNo: document.getElementById("roomNo").value,
            rate: document.getElementById("rate").value,
            folio: document.getElementById("folio").value,
            clerk: document.getElementById("clerk").value,
            guests: document.getElementById("guests").value,
            checkin: document.getElementById("checkin").value,
            checkout: document.getElementById("checkout").value,
            phone: document.getElementById("phone").value,
            idCard: imageData
        };

        bookings.push(booking);
        localStorage.setItem("hotelBookings", JSON.stringify(bookings));

        form.reset();
        renderTable();
    }

    function renderTable() {
        tableBody.innerHTML = "";

        bookings.forEach((booking, index) => {

            let imageHTML = booking.idCard
                ? `<a href="${booking.idCard}" target="_blank">
                     <img src="${booking.idCard}" width="60">
                   </a>`
                : "—";

            const row = `
                <tr>
                    <td>${booking.id}</td>
                    <td>${booking.fullName}</td>
                    <td>${booking.phone}</td>
                    <td>${booking.roomNo}</td>
                    <td>${booking.guests}</td>
                    <td>${booking.checkin}</td>
                    <td>${booking.checkout}</td>
                    <td>${booking.rate}</td>
                    <td>${booking.folio}</td>
                    <td>${booking.clerk}</td>
                    <td>${imageHTML}</td>
                    <td>
                        <button onclick="deleteBooking(${index})">حذف</button>
                        <button onclick="printBooking(${index})">طباعة</button>
                    </td>
                </tr>
            `;

            tableBody.innerHTML += row;
        });
    }

    window.deleteBooking = function (index) {
        bookings.splice(index, 1);
        localStorage.setItem("hotelBookings", JSON.stringify(bookings));
        renderTable();
    };

    window.printBooking = function (index) {
        const b = bookings[index];

        const printWindow = window.open("", "", "width=900,height=700");
        printWindow.document.write(`
            <html>
            <head>
                <title>Booking Form</title>
                <style>
                    body { font-family: Arial; padding:20px; }
                    table { width:100%; border-collapse: collapse; }
                    td, th { border:1px solid black; padding:8px; }
                </style>
            </head>
            <body>
                <h2>Nile Hotel - Booking Form</h2>
                <table>
                    <tr><td>Booking No</td><td>${b.id}</td></tr>
                    <tr><td>Full Name</td><td>${b.fullName}</td></tr>
                    <tr><td>Address</td><td>${b.address}</td></tr>
                    <tr><td>Profession</td><td>${b.profession}</td></tr>
                    <tr><td>Company</td><td>${b.company}</td></tr>
                    <tr><td>Nationality</td><td>${b.nationality}</td></tr>
                    <tr><td>Passport No</td><td>${b.passport}</td></tr>
                    <tr><td>Passport Issue</td><td>${b.passportIssue}</td></tr>
                    <tr><td>Date of Birth</td><td>${b.dob}</td></tr>
                    <tr><td>Visa Valid</td><td>${b.visaValid}</td></tr>
                    <tr><td>Entry Port</td><td>${b.entryPort}</td></tr>
                    <tr><td>Next Destination</td><td>${b.nextDestination}</td></tr>
                    <tr><td>Room No</td><td>${b.roomNo}</td></tr>
                    <tr><td>Rate</td><td>${b.rate}</td></tr>
                    <tr><td>Folio</td><td>${b.folio}</td></tr>
                    <tr><td>Clerk</td><td>${b.clerk}</td></tr>
                    <tr><td>Guests</td><td>${b.guests}</td></tr>
                    <tr><td>Check In</td><td>${b.checkin}</td></tr>
                    <tr><td>Check Out</td><td>${b.checkout}</td></tr>
                    <tr><td>Phone</td><td>${b.phone}</td></tr>
                </table>
                ${b.idCard ? `<br><img src="${b.idCard}" width="200">` : ""}
            </body>
            </html>
        `);

        printWindow.document.close();
        printWindow.print();
    };

});






