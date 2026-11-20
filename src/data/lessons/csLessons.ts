import { Lesson } from '../../types';

export const csLessons: Lesson[] = [
  {
    id: 'cs-beg-01',
    title: 'Computer Science Asoslari: Algoritmlar, Big-O Murakkabligi va Xotira',
    slug: 'cs-algorithms-big-o-memory',
    durationMinutes: 35,
    level: 'Beginner',
    summary: 'Kompyuter qanday o\'ylaydi? Algoritmlar samaradorligini Big-O notatsiyasi (O(1), O(log N), O(N), O(N^2)) orqali tahlil qilish.',
    theoryMarkdown: `
### 1. Dasturchining eng muhim poydevori: Algoritmlar va Big-O

Algoritm - bu aniq muammoni chekli qadamlarda hal qilish uchun ko'rsatmalar ketma-ketligi.
Bir xil vazifani bajaruvchi yuzlab turli algoritmlar bo'lishi mumkin. Qaysi biri eng yaxshi ekanini **Big-O notatsiyasi** yordamida baholaymiz.

### 2. Big-O shkalasi (Tezkorlik tartibi):
1. **O(1) - O'zgarmas vaqt (Constant):** Ma'lumotlar hajmi qancha bo'lishidan qat'iy nazar bir zumda bajariladi (masalan, massivdan indeks bo'yicha element olish \`arr[5]\`).
2. **O(log N) - Logarifmik vaqt:** Har qadamda qidiruv maydoni 2 baravarga qisqaradi (masalan, Binar qidiruv - Binary Search). 1 milliard element ichidan atigi 30 ta qadamda topadi!
3. **O(N) - Chiziqli vaqt (Linear):** Elementlar soni oshishi bilan vaqt ham proporsional o'sadi (oddiy for tsikli).
4. **O(N log N) - Log-chiziqli vaqt:** Eng samarali saralash algoritmlari (Merge Sort, Quick Sort, Timsort).
5. **O(N^2) - Kvadratik vaqt:** Ichma-ich tsikllar (Nested loops). Ma'lumot ko'payganda juda sekinlashadi.
6. **O(2^N) - Eksponensial:** Juda sekin, yirik ma'lumotlarda kompyuterni qotirib qo'yadi.

### 3. Taqqoslash Jadvali (N = 1,000,000 bo'lganda):
- **O(1)**: 1 ta amal
- **O(log N)**: ~20 ta amal
- **O(N)**: 1,000,000 ta amal
- **O(N^2)**: 1,000,000,000,000 (1 trillion!) amal
`,
    codeSnippet: {
      language: 'python',
      code: `def binary_search(arr, target):
    low = 0
    high = len(arr) - 1
    
    while low <= high:
        mid = (low + high) // 2
        guess = arr[mid]
        if guess == target:
            return mid # Topildi!
        if guess > target:
            high = mid - 1
        else:
            low = mid + 1
    return -1 # Topilmadi`,
      explanation: 'Binar qidiruv (Binary Search) algoritmi - O(log N) samaradorlikka ega.'
    },
    exercise: {
      id: 'ex-cs-01',
      title: 'Chiziqli Qidiruv vs Binar Qidiruv',
      type: 'python',
      instruction: '1024 ta elementdan iborat tartiblangan ro\'yxatda Binar qidiruv ko\'pi bilan necha qadamda elementni topa oladi? (log2(1024) ni hisoblang)',
      initialCode: `# Qadamlar sonini yozing
max_steps = 0
print(f"Maksimal qadamlar: {max_steps}")`,
      solutionCode: `max_steps = 10
print(f"Maksimal qadamlar: {max_steps}")`,
      hint: '2 ning 10-darajasi 1024 ga teng. Demak log2(1024) = 10.'
    },
    quiz: [
      {
        id: 'q-cs-01-1',
        question: 'Massivdan uning indeksi orqali qiymat olishning (masalan: arr[10]) vaqt murakkabligi nima?',
        options: ['O(N)', 'O(log N)', 'O(1)', 'O(N^2)'],
        correctIndex: 2,
        explanation: 'Indeks bo\'yicha xotiraga to\'g\'ridan-to\'g\'ri murojaat qilish o\'zgarmas vaqt - O(1) talab qiladi.'
      }
    ],
    criteriaToProceed: [
      'Big-O notatsiyasini kod tahlilida mustaqil hisoblay olish',
      'Binar qidiruv va chiziqli qidiruv o\'rtasidagi farqni bilish'
    ],
    resources: [
      {
        title: 'MIT OpenCourseWare: Introduction to Algorithms',
        url: 'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/',
        type: 'tutorial',
        description: 'MIT universitetining dunyo miqyosidagi bepul algoritmlar kursi'
      },
      {
        title: 'Big-O Cheat Sheet',
        url: 'https://www.bigocheatsheet.com/',
        type: 'doc',
        description: 'Barcha ma\'lumotlar tuzilmalari va algoritmlarining grafikli murakkablik jadvali'
      }
    ]
  },
  {
    id: 'cs-int-01',
    title: 'Ma’lumotlar Tuzilmalari: Stack, Queue, Linked List va Binary Tree',
    slug: 'data-structures-stack-queue-trees',
    durationMinutes: 40,
    level: 'Intermediate',
    summary: 'LIFO (Stack), FIFO (Queue), zanjirli ro\'yxatlar va ikkilik daraxtlarning arxitekturasi va real hayotdagi qo\'llanilishi.',
    theoryMarkdown: `
### 1. Ma'lumotlar Tuzilmalari nima?

Dasturlashda ma'lumotlarni qanday saqlash ularning qanchalik tez qayta ishlanishini belgilaydi:

1. **Stack (LIFO - Last In, First Out):** Oxirgi kirgan birinchi chiqadi.
   - Misol: Brauzerning "Orqaga" (Back) tugmasi, matn muharrirlaridagi "Undo" (Bekor qilish) amali, funksiyalar Call Stack i.
2. **Queue (FIFO - First In, First Out):** Birinchi kirgan birinchi chiqadi.
   - Misol: Printerga yuborilgan navbat, serverga kelgan so'rovlar navbati, xabarlar tizimi (RabbitMQ/Kafka).
3. **Linked List (Zanjirli Ro'yxat):** Elementlar xotirada ketma-ket emas, ko'rsatkichlar (pointers/references) orqali bir-biriga bog'langan.
4. **Binary Search Tree (BST - Ikkilik Qidiruv Daraxti):** Har bir tugun (node) ko'pi bilan 2 ta bolaga ega. Chap bola ota tugundan kichik, o'ng bola katta. Qidirish, qo'shish va o'chirish o'rtacha O(log N) vaqt oladi.
`,
    codeSnippet: {
      language: 'python',
      code: `class Stack:
    def __init__(self):
        self.items = []
    def push(self, item):
        self.items.append(item)
    def pop(self):
        return self.items.pop() if not self.is_empty() else None
    def is_empty(self):
        return len(self.items) == 0`,
      explanation: 'Python list asosida toza Stack sinfi.'
    },
    quiz: [
      {
        id: 'q-cs-02-1',
        question: 'Brauzerda sahifalar bo\'ylab "Orqaga" va "Oldinga" harakatlanish tarixi qaysi ma\'lumot tuzilmasi yordamida amalga oshiriladi?',
        options: ['Queue', 'Stack', 'Tree', 'Graph'],
        correctIndex: 1,
        explanation: 'Stack LIFO (Last In First Out) prinsipi bo\'yicha eng so\'nggi tashrif buyurilgan sahifalarni tartib bilan saqlaydi.'
      }
    ],
    criteriaToProceed: [
      'Stack va Queue farqlarini va real qo\'llanilishini bilish',
      'Binary Search Tree xususiyatlarini tushunish'
    ],
    resources: [
      {
        title: 'GeeksforGeeks: Data Structures Guide',
        url: 'https://www.geeksforgeeks.org/data-structures/',
        type: 'tutorial',
        description: 'Barcha ma\'lumotlar tuzilmalari bo\'yicha to\'liq bepul qo\'llanma'
      }
    ]
  }
];
