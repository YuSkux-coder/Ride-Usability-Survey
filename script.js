
const form = document.getElementById("surveyForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const answers = new FormData(form);

    const response = {
        role: answers.get("role"),
        interface: answers.get("interface"),
        fare: answers.get("fare"),
        feedback: answers.get("feedback")
    };

    console.log("Survey response:", response);

    message.textContent =
        "Thank you! Your survey answers were received by this page.";

    form.reset();
});
