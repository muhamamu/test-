function keepVowels(input) {
    const vowels = 'aeiouAEIOU';
    const result = input
        .split('')
        .filter(char => vowels.includes(char))
        .join('');
    console.log(result);
}

keepVowels(' muhammad');
keepVowels(' mahmoud');





