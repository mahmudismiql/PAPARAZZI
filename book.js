//Theme
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'dark') {
    document.body.classList.add('darkmode');
}
const switchBtn = document.getElementById('switch');
if (switchBtn) { 
    switchBtn.addEventListener('click', () => {
        document.body.classList.toggle('darkmode');
        if (document.body.classList.contains('darkmode')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });
}
//Val and localStorage
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("bookingForm");
    const email = document.getElementById("email");
    const date = document.getElementById("date");
    const time = document.getElementById("time");
    const guests = document.getElementById("Number");
    const notes = document.getElementById("note"); 
    const messageBox = document.getElementById("message");
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    date.min = `${yyyy}-${mm}-${dd}`;
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailRegex = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        let selectedDate = new Date(date.value + "T00:00:00");
        let todayCheck = new Date();
        todayCheck.setHours(0,0,0,0);
        if (
            !emailRegex.test(email.value) ||
            !date.value ||
            selectedDate <= todayCheck ||
            !time.value ||
            !guests.value
        ) {
            messageBox.style.color = "red";
            messageBox.innerText = "Invalid input";
            return;
        }
        const booking = {
            email: email.value,
            date: date.value,
            time: time.value,
            guests: guests.value,
            notes: notes.value
        };
        localStorage.setItem("bookingData", JSON.stringify(booking));
        console.log("Saved:", booking); 
        messageBox.style.color = "green";
        messageBox.innerText = "Booking saved successfully!";
        form.reset();
        
    });

});