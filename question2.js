function getASCII(char) {
    
    if (typeof char !== "string" || char.length !== 1) {
        return "Error: Please provide exactly one character";
    }

    
    return char.charCodeAt(0);
}
console.log(getASCII("a")); 
console.log(getASCII("m")); 
