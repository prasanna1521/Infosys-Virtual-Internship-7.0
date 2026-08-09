// Email validation

export function validateEmail(email){


const pattern =
 /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


return pattern.test(email);


}



// Password validation

export function validatePassword(password){


return password.length >=6;


}



// Empty field validation

export function validateRequired(value){


return value.trim() !== "";


}



// Quiz answer validation

export function validateQuizAnswer(answer){


return answer !== null &&
answer !== undefined;


}