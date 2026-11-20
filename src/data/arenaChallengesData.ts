// ==========================================
// MYTECH ACADEMY — CODE ARENA CHALLENGES
// 5 Competition Modes with Algorithmic Test Suites
// ==========================================

import { ArenaChallenge } from '../types/ecosystem';

export const ARENA_CHALLENGES: ArenaChallenge[] = [
  {
    id: 'arena-solo-1',
    mode: 'solo',
    titleUz: 'Array Chunking (Massivni Bo\'laklash)',
    descriptionUz: 'Berilgan massivni ko\'rsatilgan `size` o\'lchamidagi kichik qismlarga bo\'lib, yangi massiv sifatida qaytaruvchi `chunk(array, size)` funksiyasini yozing.',
    difficulty: 'Easy',
    timeLimitSeconds: 300, // 5 min
    starterCode: `function chunk(array, size) {
  // O'z yechimingizni yozing:
  const chunked = [];
  
  return chunked;
}`,
    solutionCode: `function chunk(array, size) {
  const chunked = [];
  for (let element of array) {
    const last = chunked[chunked.length - 1];
    if (!last || last.length === size) {
      chunked.push([element]);
    } else {
      last.push(element);
    }
  }
  return chunked;
}`,
    testCases: [
      {
        id: 'tc-1',
        inputDescription: 'chunk([1, 2, 3, 4], 2)',
        expectedOutput: '[[1, 2], [3, 4]]',
        testFn: `(code) => {
          const fn = new Function(code + '; return chunk;')();
          const res = fn([1, 2, 3, 4], 2);
          return JSON.stringify(res) === JSON.stringify([[1, 2], [3, 4]]);
        }`
      },
      {
        id: 'tc-2',
        inputDescription: 'chunk([1, 2, 3, 4, 5], 2)',
        expectedOutput: '[[1, 2], [3, 4], [5]]',
        testFn: `(code) => {
          const fn = new Function(code + '; return chunk;')();
          const res = fn([1, 2, 3, 4, 5], 2);
          return JSON.stringify(res) === JSON.stringify([[1, 2], [3, 4], [5]]);
        }`
      },
      {
        id: 'tc-3',
        inputDescription: 'chunk([1, 2, 3], 5)',
        expectedOutput: '[[1, 2, 3]]',
        testFn: `(code) => {
          const fn = new Function(code + '; return chunk;')();
          const res = fn([1, 2, 3], 5);
          return JSON.stringify(res) === JSON.stringify([[1, 2, 3]]);
        }`
      }
    ],
    xpReward: 120,
    tags: ['Algorithms', 'Array', 'Solo']
  },
  {
    id: 'arena-1v1-1',
    mode: '1v1',
    titleUz: '1v1 Duel: Palindrome Checker',
    descriptionUz: 'Berilgan matn (string) chapdan ham, o\'ngdan ham bir xil o\'qilishini (palindrom) tekshiruvchi `isPalindrome(str)` funksiyasini tezkorlik bilan yozing. Bo\'sh joylar va katta-kichik harflar hisobga olinmasin.',
    difficulty: 'Medium',
    timeLimitSeconds: 240, // 4 min
    starterCode: `function isPalindrome(str) {
  // Matn palindrom ekanligini true yoki false sifatida qaytaring:
  
  return false;
}`,
    solutionCode: `function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  return cleaned === cleaned.split('').reverse().join('');
}`,
    testCases: [
      {
        id: 'tc-1',
        inputDescription: 'isPalindrome("level")',
        expectedOutput: 'true',
        testFn: `(code) => {
          const fn = new Function(code + '; return isPalindrome;')();
          return fn("level") === true;
        }`
      },
      {
        id: 'tc-2',
        inputDescription: 'isPalindrome("Aziza")',
        expectedOutput: 'true',
        testFn: `(code) => {
          const fn = new Function(code + '; return isPalindrome;')();
          return fn("Aziza") === true;
        }`
      },
      {
        id: 'tc-3',
        inputDescription: 'isPalindrome("A man, a plan, a canal: Panama")',
        expectedOutput: 'true',
        testFn: `(code) => {
          const fn = new Function(code + '; return isPalindrome;')();
          return fn("A man, a plan, a canal: Panama") === true;
        }`
      },
      {
        id: 'tc-4',
        inputDescription: 'isPalindrome("hello")',
        expectedOutput: 'false',
        testFn: `(code) => {
          const fn = new Function(code + '; return isPalindrome;')();
          return fn("hello") === false;
        }`
      }
    ],
    xpReward: 150,
    tags: ['1v1 Battle', 'String', 'Regex']
  },
  {
    id: 'arena-daily-1',
    mode: 'daily',
    titleUz: 'Kunlik Missiya: Two Sum',
    descriptionUz: 'Berilgan sonlar massivida yig\'indisi `target` ga teng bo\'ladigan ikkita sonning indekslarini `[idx1, idx2]` ko\'rinishida qaytaruvchi `twoSum(nums, target)` funksiyasini yozing.',
    difficulty: 'Medium',
    timeLimitSeconds: 600, // 10 min
    starterCode: `function twoSum(nums, target) {
  // O(n) vaqt murakkabligida Map yordamida yeching:
  
  return [];
}`,
    solutionCode: `function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const diff = target - nums[i];
    if (map.has(diff)) {
      return [map.get(diff), i];
    }
    map.set(nums[i], i);
  }
  return [];
}`,
    testCases: [
      {
        id: 'tc-1',
        inputDescription: 'twoSum([2, 7, 11, 15], 9)',
        expectedOutput: '[0, 1]',
        testFn: `(code) => {
          const fn = new Function(code + '; return twoSum;')();
          const res = fn([2, 7, 11, 15], 9);
          return JSON.stringify(res) === JSON.stringify([0, 1]);
        }`
      },
      {
        id: 'tc-2',
        inputDescription: 'twoSum([3, 2, 4], 6)',
        expectedOutput: '[1, 2]',
        testFn: `(code) => {
          const fn = new Function(code + '; return twoSum;')();
          const res = fn([3, 2, 4], 6);
          return JSON.stringify(res) === JSON.stringify([1, 2]);
        }`
      },
      {
        id: 'tc-3',
        inputDescription: 'twoSum([3, 3], 6)',
        expectedOutput: '[0, 1]',
        testFn: `(code) => {
          const fn = new Function(code + '; return twoSum;')();
          const res = fn([3, 3], 6);
          return JSON.stringify(res) === JSON.stringify([0, 1]);
        }`
      }
    ],
    xpReward: 200,
    tags: ['Daily', 'Hash Map', 'LeetCode']
  },
  {
    id: 'arena-group-1',
    mode: 'group',
    titleUz: 'Jamoaviy Sprint: Deep Object Flattener',
    descriptionUz: 'Har qanday chuqur o\'rnatilgan obyektni (nested object) bir tekis nuqtali kalitlarga ega (`a.b.c`) tekis obyektga aylantiruvchi `flattenObject(obj)` funksiyasini yozing.',
    difficulty: 'Hard',
    timeLimitSeconds: 600,
    starterCode: `function flattenObject(obj, prefix = '') {
  // Rekursiv yechim yozing:
  const result = {};
  
  return result;
}`,
    solutionCode: `function flattenObject(obj, prefix = '') {
  const result = {};
  for (const key in obj) {
    if (!obj.hasOwnProperty(key)) continue;
    const newKey = prefix ? prefix + '.' + key : key;
    if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
      Object.assign(result, flattenObject(obj[key], newKey));
    } else {
      result[newKey] = obj[key];
    }
  }
  return result;
}`,
    testCases: [
      {
        id: 'tc-1',
        inputDescription: 'flattenObject({ a: { b: 1, c: 2 } })',
        expectedOutput: '{ "a.b": 1, "a.c": 2 }',
        testFn: `(code) => {
          const fn = new Function(code + '; return flattenObject;')();
          const res = fn({ a: { b: 1, c: 2 } });
          return res['a.b'] === 1 && res['a.c'] === 2;
        }`
      },
      {
        id: 'tc-2',
        inputDescription: 'flattenObject({ user: { name: "Ali", address: { city: "Toshkent" } } })',
        expectedOutput: '{ "user.name": "Ali", "user.address.city": "Toshkent" }',
        testFn: `(code) => {
          const fn = new Function(code + '; return flattenObject;')();
          const res = fn({ user: { name: "Ali", address: { city: "Toshkent" } } });
          return res['user.name'] === 'Ali' && res['user.address.city'] === 'Toshkent';
        }`
      }
    ],
    xpReward: 250,
    tags: ['Group Sprint', 'Recursion', 'Object Manipulation']
  },
  {
    id: 'arena-tourney-1',
    mode: 'tournament',
    titleUz: 'Haftalik Chempionat: Valid Parentheses & Bracket Matching',
    descriptionUz: 'Qavslar ketma-ketligi (`()`, `{}`, `[]`) to\'g\'ri ochilib, mos tartibda yopilganligini Stack yordamida tekshiruvchi `isValid(s)` funksiyasini tuzing.',
    difficulty: 'Hard',
    timeLimitSeconds: 480,
    starterCode: `function isValid(s) {
  // Stack (To'plam) ma'lumotlar tuzilmasidan foydalaning:
  
  return false;
}`,
    solutionCode: `function isValid(s) {
  const stack = [];
  const map = { ')': '(', '}': '{', ']': '[' };
  for (let char of s) {
    if (char === '(' || char === '{' || char === '[') {
      stack.push(char);
    } else if (map[char]) {
      if (stack.pop() !== map[char]) return false;
    }
  }
  return stack.length === 0;
}`,
    testCases: [
      {
        id: 'tc-1',
        inputDescription: 'isValid("()[]{}")',
        expectedOutput: 'true',
        testFn: `(code) => {
          const fn = new Function(code + '; return isValid;')();
          return fn("()[]{}") === true;
        }`
      },
      {
        id: 'tc-2',
        inputDescription: 'isValid("(]")',
        expectedOutput: 'false',
        testFn: `(code) => {
          const fn = new Function(code + '; return isValid;')();
          return fn("(]") === false;
        }`
      },
      {
        id: 'tc-3',
        inputDescription: 'isValid("{[]}")',
        expectedOutput: 'true',
        testFn: `(code) => {
          const fn = new Function(code + '; return isValid;')();
          return fn("{[]}") === true;
        }`
      }
    ],
    xpReward: 300,
    tags: ['Tournament', 'Stack', 'Data Structures']
  }
];
