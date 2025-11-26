
function Tax(evt, tabName) {
    // Hide all tab contents
    const boxes = document.getElementsByClassName("box");
    for (let box of boxes) {
        box.style.display = "none";
    }

    // Remove active class from all buttons
    const btns = document.getElementsByClassName("btn");
    for (let btn of btns) {
        btn.classList.remove("active");
    }

    // Show selected tab
    document.getElementById(tabName).style.display = "block";

    // Add active style to current tab button
    evt.currentTarget.classList.add("active");
}
