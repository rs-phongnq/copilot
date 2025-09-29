function factorial(n) {
    if (n < 0) {
        throw new RangeError("Negative numbers do not have a factorial");
    }
    
    // Check for numbers too large (factorial(171) = Infinity in JavaScript)
    if (n > 170) {
        throw new RangeError("Input too large. Maximum supported value is 170");
    }
    
    // Base cases: 0! = 1 and 1! = 1
    if (n === 0 || n === 1) {
        return 1;
    }
    
    // Calculate factorial iteratively
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    
    return result;
}

// Example usage:
console.log(factorial(5)); // Output: 120