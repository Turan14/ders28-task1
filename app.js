function isValidNumber(phone) {
  
  if (phone.startsWith('+7') && phone.length === 12) {
    return true;
  } else {
    return false;
  }
}


console.log(isValidNumber('+71234567890')); 
console.log(isValidNumber('6123567890'));  
console.log(isValidNumber('+71234567890'));  