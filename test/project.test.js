import assert from "node:assert";
import { analyzeArray, caesarCipher, calculator, capitalize, reverseString } from "../testFunctions.js";

suite("capitalize()", () => {
    const testParams = [
        {title: "Capitalize single word (all lowercase)" , arg: "book", expected: "Book"},
        {title: "Return already capitalized word" , arg: "Book", expected: "Book"},
        {title: "Capitalize word nested in numbers" , arg: "123book998", expected: "123Book998"},
        {title: "Capitalize word nested in other characters" , arg: "*&@#!!,@book$*.", expected: "*&@#!!,@Book$*."},
        {title: "Capitalize word with leading and trailing spaces" , arg: "   book      ", expected: "   Book      "},
        {title: "Capitalize first word of multi word string" , arg: "an old book", expected: "An old book"},
        {title: "Capitalize word despite escape characters" , arg: "\n\t\"book\"", expected: "\n\t\"Book\""},
    ]

    testParams.forEach(({title, arg, expected}) => {
        test(title, () => {
            assert.strictEqual(capitalize(arg), expected);
        });
    });
});

suite("reverseString()", () => {
    const testParams = [
        {title: "Return reversed string (only letters)", arg: "hello", expected: "olleh"},
        {title: "Return reversed string (only numbers)", arg: "02468", expected: "86420"},
        {title: "Return reversed string (letters and spaces)", arg: "hello new world", expected: "dlrow wen olleh"},
        {title: "Return reversed string (letters, numbers and spaces)", arg: "32hello 29 world7", expected: "7dlrow 92 olleh23"},
        {title: "Return reversed string (letters and symbols)", arg: "%*!%hello#$^", expected: "^$#olleh%!*%"},
    ]

    testParams.forEach(({title, arg, expected}) => {
        test(title, () => {
            assert.strictEqual(reverseString(arg), expected);
        });
    });
});

suite("caesarCipher()", () => {
    const testParams = [
        {title: "shift single letter", arg: {w: "x", s: 9}, expected: "g"},
        {title: "shift single word", arg: {w: "hello", s: 5}, expected: "mjqqt"},
        {title: "shift single word preserving case", arg: {w: "hElLo", s: 5}, expected: "mJqQt"},
        {title: "shift multiple words with spaces", arg: {w: "when where why", s: 7}, expected: "dolu dolyl dof"},
        {title: "shift multiple words and ignore special characters", arg: {w: "!!*when wh#@ere&^#why_", s: 7}, expected: "!!*dolu do#@lyl&^#dof_"},
        {title: "shift many spaces (1394)", arg: {w: "hello", s: 1394}, expected: "xubbe"},
        {title: "shift zero spaces", arg: {w: "hello", s: 0}, expected: "hello"},
    ]

    testParams.forEach(({title, arg, expected}) => {
        test(title, () => {
            assert.strictEqual(caesarCipher(arg.w, arg.s), expected);
        });
    });
});

suite("analyzeArray()", () => {
    const testParams = [
        {title: "analyze small array of integers", arg: [4, 3, 8], expected: {average: 5, min: 3, max: 8, length: 3}},
        {title: "analyze array with large numbers", arg: [1.53e7, 2.9912e8, 7.8832e10], expected: {average: 2.638214e10, min: 1.53e7, max: 7.8832e10, length: 3}},
        {title: "analyze array of positive and negative integers", arg: [4, 3, -8, -10, 2, 0, -12], expected: {average: -3, min: -12, max: 4, length: 7}},
        {title: "analyze array of floats", arg: [4.2, 3.9, 8.15, -9.1, 20.02, 0.4, -3.21], expected: {average: 3.48, min: -9.1, max: 20.02, length: 7}},
        {title: "analyze array with one element", arg: [4], expected: {average: 4, min: 4, max: 4, length: 1}},
        {title: "analyze array with only zeros", arg: [0, 0, 0, 0], expected: {average: 0, min: 0, max: 0, length: 4}},
    ]

    testParams.forEach(({title, arg, expected}) => {
        test(title, () => {
            assert.deepStrictEqual(analyzeArray(arg), expected);
        });
    });
});

suite("calculator", () => {
    suite("add()", () => {
        const testParams = [
            {title: "add two positive numbers", arg: {n1: 3, n2: 12}, expected: 15},
            {title: "add a positive and negative number", arg: {n1: 10, n2: -8}, expected: 2},
            {title: "add two negative numbers", arg: {n1: -10, n2: -8}, expected: -18},
            {title: "add two string type numbers", arg: {n1: "7", n2: "6"}, expected: 13},
            {title: "add non-intiger numbers", arg: {n1: 10.2, n2: 6.6}, expected: 16.8},
        ]

        testParams.forEach(({title, arg, expected}) => {
            test(title, () => {
                assert.strictEqual(calculator.add(arg.n1, arg.n2), expected);
            });
        });
    });

    suite("subtract()", () => {
        const testParams = [
            {title: "subtract two positive numbers", arg: {n1: 13, n2: 2}, expected: 11},
            {title: "subtract a positive and negative number", arg: {n1: 10, n2: -8}, expected: 18},
            {title: "subtract two negative numbers", arg: {n1: -10, n2: -8}, expected: -2},
            {title: "subtract two string type numbers", arg: {n1: "21", n2: "9"}, expected: 12},
            {title: "subtract non-intiger numbers", arg: {n1: 11.5, n2: 8.7}, expected: 2.8},
        ]

        testParams.forEach(({title, arg, expected}) => {
            test(title, () => {
                assert.strictEqual(calculator.subtract(arg.n1, arg.n2), expected);
            });
        });
    });

    suite("multiply()", () => {
        const testParams = [
            {title: "multiply two positive numbers", arg: {n1: 6, n2: 4}, expected: 24},
            {title: "multiply a positive and negative number", arg: {n1: 10, n2: -8}, expected: -80},
            {title: "multiply two negative numbers", arg: {n1: -5, n2: -3}, expected: 15},
            {title: "multiply two string type numbers", arg: {n1: "3", n2: "12"}, expected: 36},
            {title: "multiply by zero", arg: {n1: 8, n2: 0}, expected: 0},
            {title: "multiply non-intiger numbers", arg: {n1: 9.8, n2: 2.6}, expected: 25.48},
        ]

        testParams.forEach(({title, arg, expected}) => {
            test(title, () => {
                assert.strictEqual(calculator.multiply(arg.n1, arg.n2), expected);
            });
        });
    });

    suite("divide()", () => {
        const testParams = [
            {title: "divide two positive numbers", arg: {n1: 12, n2: 4}, expected: 3},
            {title: "divide a positive and negative number", arg: {n1: 30, n2: -5}, expected: -6},
            {title: "divide two negative numbers", arg: {n1: -8, n2: -2}, expected: 4},
            {title: "divide two string type numbers", arg: {n1: "25", n2: "5"}, expected: 5},
            {title: "divide non-intiger numbers", arg: {n1: 22.8, n2: 2.5}, expected: 9.12},
        ]

        testParams.forEach(({title, arg, expected}) => {
            test(title, () => {
                assert.strictEqual(calculator.divide(arg.n1, arg.n2), expected);
            });
        });
    });
})