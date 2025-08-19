function likes(names) {
    if (!Array.isArray(names)) return ''
    
    if (names.length === 0) return "no one likes this";
    
    if (names.length === 1) return `${names[0]} likes this`;
    
    let message = '';
    
    message = names[0];
  
    if (message.length === 2) message = message + ` and ${message[1]} like this`
    else message = message + `, ${message[1]}`
  
    if (message.length === 3) message = message + ` and ${message[2]} like this`
  
    if (message.length > 3) message = message + ` and ${message.length - 2} others like this`
    
    return message;
}