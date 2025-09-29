function factorial(n) {
    if (n < 0) return undefined;
    if (n === 0) return 1;
    return n * factorial(n - 1);
}

test('factorial of 0 is 1', () => {
    expect(factorial(0)).toBe(1);
});

test('factorial of 1 is 1', () => {
    expect(factorial(1)).toBe(1);
});

test('factorial of 5 is 120', () => {
    expect(factorial(5)).toBe(120);
});

test('factorial of 3 is 6', () => {
    expect(factorial(3)).toBe(6);
});

test('factorial of negative number is undefined', () => {
    expect(factorial(-1)).toBeUndefined();
});