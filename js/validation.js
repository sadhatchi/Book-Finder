
export function validateName(name) {
    return name.trim().length >= 3;
}

export function validateEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email.trim());
}

export function validateMessage(message) {
    return message.trim().length >= 10;
}
