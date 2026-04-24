// Selecting all the FAQ questions.
const questions = document.querySelectorAll(".faq-question");

//cLooping through each question.
questions.forEach(question => {
    question.addEventListener("click", () => {
    
        // Toggle active class
    const answer = question.nextElementSibling;

    if (answer.style.maxHeight){
        answer.style.maxHeight = null;
    }else{
        answer.style.maxHeight = answer.scrollHeight + "px";
    }

    });
});

// Contact form validation
const form = document.getElementById("contactForm");

if(form){
    form.addEventListener("submit", function(e){
        e.preventDefault();

    // Inputs
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const interest = document.getElementById("interest");
    const message = document.getElementById("message");

    // Errors
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const interestError = document.getElementById("interestError");
    const messageError = document.getElementById("messageError");

    // Reset errors
    nameError.textContent = "";
    emailError.textContent = "";
    interestError.textContent = "";
    messageError.textContent = "";

    let valid = true;

    // Name validation
    if(name.value.trim() === ""){
        nameError.textContent = "Name is required";
        valid = false;
    }

    // Email validation
    if(email.value.trim() === ""){
        emailError.textContent = "Email is required";
        valid = false;
    }

    // Interest validation
    if(interest.value.trim() === ""){
        interestError.textContent = "Please select an interest";
        valid = false;
    }

    // Message validation
    if(message.value.trim() === ""){
        messageError.textContent = "Message is required";
        valid = false;
    }

    if(valid){
        alert("Message sent successfully!");
        form.reset();
    }
    });
}