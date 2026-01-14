document.addEventListener('DOMContentLoaded', () => {
    const admissionForm = document.querySelector('.admission-form');

    // Function to validate length and show alert
    const validateLength = (inputElement, fieldName) => {
        if (inputElement.value.length > 0 && inputElement.value.length < 6) {
            alert(`${fieldName} must be at least 6 characters long.`);
            inputElement.focus();
            return false;
        }
        return true;
    };

    admissionForm.addEventListener('submit', (event) => {
        const studentName = document.getElementById('studentName');
        const parentName = document.getElementById('parentName');
        const address = document.getElementById('address');

        // Check each text field for the 6-character requirement
        const isNameValid = validateLength(studentName, 'Full Name');
        if (!isNameValid) return event.preventDefault();

        const isParentValid = validateLength(parentName, 'Father/Guardian Name');
        if (!isParentValid) return event.preventDefault();

        const isAddressValid = validateLength(address, 'Permanent Address');
        if (!isAddressValid) return event.preventDefault();
        
        // If all validations pass
        alert("Form submitted successfully!");
    });
});

console.log("it has been saved")
