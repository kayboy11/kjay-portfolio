
// CONTACT FORM FUNCTIONALITY

const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const message = contactForm.querySelector("textarea").value;

    const phoneNumber = "2349030386089";

    const whatsappMessage = `Hello KJAY,

I am ${name}.

Email Address: ${email}

I would like to make the following enquiry:

${message}

Thank you.`;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank");

});
