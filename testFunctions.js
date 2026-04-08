function capitalize(word) {
	if (word.length > 40) {
		return new Error("Char Limit Error: word exceeds limit of 40 characters");
	}

	for (let i = 0; i < word.length; i++) {
		if (/[a-z]/i.test(word[i])) {
			const cap = word[i].toUpperCase();
			const start = word.slice(0, i);
			const end = word.slice(i + 1, word.length);
			const newWord = start.concat(cap, end);
			return newWord;
		}
	}

	return new Error("Invalid Char Error: word must have at least 1 letter");
}

function reverseString(word) {
	if (word.length > 80) {
		return new Error("Char Limit Error: string exceeds limit of 80 characters");
	}

	return word.split("").reverse().join("");
}

function caesarCipher(word, shiftCount) {
	const alphabet = "abcdefghijklmnopqrstuvwxyz".split("");

	return word
		.split("")
		.map((char) => {
			if (!/[a-z]/i.test(char)) {
				return char;
			}

			let isUpper = false;

			if (/[A-Z]/.test(char)) {
				isUpper = true;
			}

			const pos = alphabet.indexOf(char.toLowerCase());
			let move =
				shiftCount + pos < alphabet.length
					? pos + shiftCount
					: shiftCount - (alphabet.length - pos);
			while (move > alphabet.length) {
				move = move - alphabet.length;
			}

			return isUpper ? alphabet[move].toUpperCase() : alphabet[move];
		})
		.join("");
}

function analyzeArray(arr) {
	arr.forEach((element) => {
		if (Number.isNaN(+element)) {
			throw new Error(
				"NaN Error: one or more of the elements in the array is not a valid number. Ensure all array elements are of type Number",
			);
		}
	});

	const avg = arr.reduce((pV, cV) => pV + cV, 0) / arr.length;
	const min = arr.reduce((pV, cV) => {
		return pV < cV ? pV : cV;
	});
	const max = arr.reduce((pV, cV) => {
		return pV > cV ? pV : cV;
	});

	return {
		average: parseFloat(avg.toFixed(6)),
		min: parseFloat(min.toFixed(6)),
		max: parseFloat(max.toFixed(6)),
		length: arr.length,
	};
}

const calculator = {
	add: (a1, a2) => {
		if (Number.isNaN(+a1) || Number.isNaN(+a2)) {
			return new Error("NaN Error: one or more operands is not a valid number");
		}

		return parseFloat((+a1 + +a2).toFixed(4));
	},
	subtract: (min, sub) => {
		if (Number.isNaN(+min) || Number.isNaN(+sub)) {
			return new Error("NaN Error: one or more operands is not a valid number");
		}

		return parseFloat((+min - +sub).toFixed(6));
	},
	divide: (dive, divs) => {
		if (Number.isNaN(+dive) || Number.isNaN(+divs)) {
			return new Error("NaN Error: one or more operands is not a valid number");
		}

		return parseFloat((+dive / +divs).toFixed(6));
	},
	multiply: (multic, multip) => {
		if (Number.isNaN(+multic) || Number.isNaN(+multip)) {
			return new Error("NaN Error: one or more operands is not a valid number");
		}

		return parseFloat((+multic * +multip).toFixed(6));
	},
};

export { capitalize, reverseString, calculator, caesarCipher, analyzeArray };
