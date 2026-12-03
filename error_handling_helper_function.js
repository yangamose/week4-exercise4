function validateUserInput(name, age) {
  // Check 1: Name must be text, not empty
  if (typeof name !== "string" || name.trim() === "") {
    throw new Error("Name must be a string");
  } // Check 2: Age must be a number
  if (typeof age !== "number" || isNaN(age)) {
    throw new TypeError("Age must be a number");
  } // Check 3: Age must be 0 - 120
  if (age < 0 || age > 120) {
    throw new RangeError("age must be between 1 to 100");
  }
  return "Valid Name: " + name + " Age: " + age;
}

try {
  console.log(validateUserInput("yanga", 21));
} catch (error) {
  console.log("Error: " + error.message);
}
try {
  console.log(validateUserInput("", 22));
} catch (error) {
  console.log("Error: " + error.name + " - " + error.message);
}
try {
  console.log(validateUserInput("khanya", "10"));
} catch (error) {
  console.log("Error: " + error.name + " - " + error.message);
}
try {
  console.log(validateUserInput("mabali", 150));
} catch (error) {
  console.log("Error: " + error.name + " - " + error.message);
}
// TODO: Create a function that demonstrates multiple error type
function demonstrateMultipleErrorTypes(type) {
  try {
    if (type === "type") {
      let num = 123;
      num.toUpperCase();
    } else if (type === "reference") {
      console.log("realvariable");
    } else if (type === "range") {
      let arr = [1, 2, 3];
      arr.length = -5;
    } else if (type === "syntax") {
      eval("let x = ;");
    } else if (type === "custom") {
      throw new Error("invalid password!");
    }
  } catch (error) {
    console.log("Caught a " + error.name + ": " + error.message);
  } finally {
    console.log("finally ran for: " + type);
  }
}
demonstrateMultipleErrorTypes("type");
demonstrateMultipleErrorTypes("reference");
demonstrateMultipleErrorTypes("range");
demonstrateMultipleErrorTypes("syntax");
demonstrateMultipleErrorTypes("custom");
// TODO: Create a collection of helper functions for string manipulation
let stringHelpers = {
  capitalize: function (str) {
    if (typeof str !== "string") return "Please give me text";
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  },

  reverse: function (str) {
    if (typeof str !== "string") return "Please give me text";
    return str.split("").reverse().join("");
  },

  wordCount: function (str) {
    if (typeof str !== "string" || str.trim() === "") return 0;
    return str.trim().split(" ").length;
  },

  toTitleCase: function (str) {
    if (typeof str !== "string") return "Please give me text";
    return str
      .toLowerCase()
      .split(" ")
      .map(function (word) {
        return word.charAt(0).toUpperCase() + word.slice(1);
      })
      .join(" ");
  },
};
console.log("capitalize: " + stringHelpers.capitalize("lina"));
console.log("reverse: " + stringHelpers.reverse("hello"));
console.log("wordCount: " + stringHelpers.wordCount("I love coding"));
console.log("toTitleCase: " + stringHelpers.toTitleCase("hello world"));
// TODO: Create helper functions for array operations
let arrayHelpers = {
  findMax: function (arr) {
    if (!Array.isArray(arr) || arr.length === 0)
      return "Please give me a non-empty array";
    return Math.max(...arr);
  },

  findMin: function (arr) {
    if (!Array.isArray(arr) || arr.length === 0)
      return "Please give me a non-empty array";
    return Math.min(...arr);
  },

  sum: function (arr) {
    if (!Array.isArray(arr)) return "Please give me an array";
    let total = 0;
    for (let i = 0; i < arr.length; i++) {
      total += arr[i];
    }
    return total;
  },

  removeDuplicates: function (arr) {
    if (!Array.isArray(arr)) return "Please give me an array";
    return [...new Set(arr)];
  },

  average: function (arr) {
    if (!Array.isArray(arr) || arr.length === 0) return 0;
    return arrayHelpers.sum(arr) / arr.length;
  },
};

let numbers = [1, 5, 3, 5, 10, 1];
console.log("Array: " + numbers);
console.log("findMax: " + arrayHelpers.findMax(numbers));
console.log("findMin: " + arrayHelpers.findMin(numbers));
console.log("sum: " + arrayHelpers.sum(numbers));
console.log("average: " + arrayHelpers.average(numbers));
console.log("removeDuplicates: " + arrayHelpers.removeDuplicates(numbers));
