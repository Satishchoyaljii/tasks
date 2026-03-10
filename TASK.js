
// problem 3
function FizzBuzz(n) {
    let arr = [];
    for (let i = 1; i <= n; i++) {
        if (i % 3 === 0) {
            arr.push("Fizz");
        }
        else if (i % 5 === 0) {
            arr.push("Buzz");
        }
        else {
            arr.push(i);
        }
    }
    console.log(arr);

}

function reversestring(str)
{
let string = "";
for(let i = str.length - 1; i>=0; i--)
{
    string+=str[i];
}
return string;
}

// console.log(reversestring("satish"));

// FizzBuzz(5);

// problem 4
function max() {
    let arr = [3, 1, 4, 1, 5];
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    console.log(max);

}

// max();

// problem 5
function sumofarray() {
    let arr = [3, 1, 4, 1, 5];
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    console.log(sum);
}

// sumofarray();

// problem 6
function checkEven_odd(n) {
    if (n % 2 == 0) {
        console.log("even");
    }
    else {
        console.log("odd");
    }
}

//problem 7
function convertStringToNumber(str) {
    let num = 0;

    for (let i = 0; i < str.length; i++) {
        let digit = str[i] - '0';
        num = num * 10 + digit;
    }

    return num;
}

console.log(stringToNumber("123"));

// problem 9
function removeDuplicates() {
    let arr = [1, 2, 2, 3, 1];
    let unique = [];
    for (let index = 0; index < arr.length; index++) {
        if (!unique.includes(arr[index])) {
            unique.push(arr[index]);
        }
    }
    console.log("remove duplicates", unique);
}

// removeDuplicates();

//problem 12
function findMissingNumber() {
    let arr = [1, 3, 4, 5, 6];
    let n = arr.length + 1;

    let total = n * (n + 1) / 2;

    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }

    console.log("Missing number:", total - sum);

}

// findMissingNumber();
// problem 13
function moveZeros(arr) {
    let n = arr.length;
    let count = 0;
    for (let i = 0; i < n; i++) {
        if (arr[i] != 0) {
            arr[count] = arr[i];
            count++;
        }
    }
    while (count < n) {
        arr[count] = 0;
        count++;
    }
    console.log(arr);
}

// moveZeros([0, 1, 0, 3, 12]);

// problem 14
function comman_in_both_array(arr1, arr2) {
    let arr3 = [];
    for (let i = 0; i < arr1.length; i++) {
        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] == arr2[j]) {
                arr3.push(arr1[i]);
            }
        }
    }
    console.log(arr3);
}

// comman_in_both_array([1, 2, 3, 4, 5], [1, 2, 5, 7, 9]);

// problem 15
function sum_of_two_no(arr, target) {
    let arr1 = [];
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] + arr[j] == target) {
                arr1.push(i, j);
            }
        }
    }
    console.log("target index", arr1);
}

// sum_of_two_no([1, 2, 3, 4, 5], 6);

// problem 16
function check_duplicate(arr) {

    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] == arr[j]) {
                return true;
            }
        }
    }
    return false;
}

// console.log(check_duplicate([1,2, 2, 3, 4, 5]));

// problem 17
function productExceptSelf(arr) {
    let product = 1;
    let arr1 = [];
    for (let i = 0; i < arr.length; i++) {
        product *= arr[i];
    }
    for (let i = 0; i < arr.length; i++) {
        arr1.push(product / arr[i]);
    }
    console.log(arr1);
}

// productExceptSelf([1,2, 3, 4]);

// problem 18
function FindSecondLargest() {
    let arr = [12, 13, 1, 10, 34, 1];
    let max = arr[0];
    let secondMax = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            secondMax = max;
            max = arr[i];
        }
        else if (arr[i] > secondMax && arr[i] < max) {
            secondMax = arr[i];
        }
    }
    console.log("second largest", secondMax);
}

//  FindSecondLargest();

// problem 19
function Chunk_Array(array, size) {
    let arr = [];
    for (let i = 0; i < array.length; i += size) {
        arr.push(array.slice(i, i + size));
    }
    console.log(arr);

}

// Chunk_Array([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);

// problem 20
function FlattenArray() {
    let arr = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
    let arr1 = [];
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr[i].length; j++) {
            arr1.push(arr[i][j]);
        }
    }
    console.log(arr1);
}

// FlattenArray();

// problem 21
function Factorial(n) {
    let fact = 1;
    for (let i = 1; i <= n; i++) {
        fact *= i;
    }
    console.log('factorial', fact);
}

// Factorial(5);    

// problem 22
function Fibonacci_Sequence(n) {
    let arr = [0, 1];
    for (let i = 2; i < n; i++) {
        arr.push(arr[i - 1] + arr[i - 2]);
    }
    console.log(arr);
}

// Fibonacci_Sequence(5);

// problem 23
function Is_Prime_Number(n) {
    for (let i = 2; i < n; i++) {
        if (n % i == 0) {
            return false;
        }
    }
    return true;
}

// console.log(Is_Prime_Number(5));

// problem 24
function Power_of_Two(n) {
    for (let i = 0; i < n; i++) {
        if (Math.pow(2, i) == n) {
            return true;
        }
    }
    return false;
}

// console.log(Power_of_Two(8));

// problem 25
function Capitalize_Words() {
    let str = "hello world";
    let arr = str.split(" ");
    for (let i = 0; i < arr.length; i++) {
        arr[i] = arr[i].charAt(0).toUpperCase() + arr[i].slice(1);
    }
    console.log(arr.join(" "));
}
// Capitalize_Words();


// problem 26
function Longest_Substring_Without_Repeating_Characters() {
    let str = "abcabcbb";
    let arr = [];
    let max = 0;
    for (let i = 0; i < str.length; i++) {
        if (arr.includes(str[i])) {
            arr = arr.slice(arr.indexOf(str[i]) + 1);
        }
        arr.push(str[i]);
        max = Math.max(max, arr.length);
    }
    console.log(max);
}

// Longest_Substring_Without_Repeating_Characters ();


// problem 31
function two_sum(arr, target) {

    let arr1 = [];
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] + arr[j] == target) {
                arr1.push(i, j);
            }
        }
    }
    console.log(arr1);
}

// two_sum([2, 7, 11, 15], 9);


// problem 32
function MergeSortedArrays(arr1, arr2) {
    return [...a, ...b].sort((x, y) => x - y);
}

//problem 34
function RemoveElement(arr, val) {
    let arr1 = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] != val) {
            arr1.push(arr[i]);
        }
    }
    console.log(arr1);
}

// RemoveElement([3,2,2,3], 3);

// problem 36
function wordFrequency(str) {
    let wordsArr = str.split(" ");
    let freq = {};
    for (let index = 0; index < wordsArr.length; index++) {
        if (freq[words[i]]) {
            freq[words[i]]++;
        } else {
            freq[words[i]] = 1;
        }
    }
    return freq;
}

// console.log(wordFrequency("hello world hello"));

// problem 37
function isAnagram(s, t) {

    if (s.length !== t.length) {
        return false;
    }

    let str1 = s.split("").sort().join("");
    let str2 = t.split("").sort().join("");

    return str1 === str2;
}

// console.log(isAnagram("anagram","nagaram"));

