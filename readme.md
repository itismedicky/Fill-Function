# 📝 Fill Function

A simple JavaScript exercise to replicate the behavior of the built-in `.fill()` method using loops.  
Latihan JavaScript sederhana untuk meniru fungsi bawaan `.fill()` dengan menggunakan perulangan.

---

## 💡 Hints / Petunjuk

- You must use a **while loop** in your implementation.
- Wajib menggunakan **while loop** dalam implementasi.

---

## 🎯 Objectives / Tujuan

- Be able to use built-in functions on arrays. / Mampu menggunakan built-in function pada Array.
- Be able to manipulate arrays manually. / Mampu melakukan manipulasi pada sebuah Array.
- Be able to write a function and understand the use of parameters. / Mampu membuat function dan mengerti penggunaan parameter.

---

## 📝 Directions / Instruksi

- EN: You are asked to create a function `fill` with **4 parameters**:

  - `data` (mandatory) → must be an array.
  - `value` (mandatory) → the value to fill with.
  - `start` (optional, integer) → starting index (default 0).
  - `end` (optional, integer) → ending index (default = array length).

  The function should fill the array from `start` index up to but not including `end` with `value`.

- ID: Buatlah sebuah function `fill` dengan **4 parameter**:

  - `data` (wajib) → tipe array.
  - `value` (wajib) → nilai yang akan digunakan untuk mengisi.
  - `start` (opsional, integer) → index mulai (default 0).
  - `end` (opsional, integer) → index akhir (default panjang array).

  Function ini harus mengganti elemen array mulai dari index `start` sampai sebelum `end` dengan `value`.

---

## 📚 Examples / Contoh

```js
console.log(fill());
// Output: Invalid input

console.log(fill(["Alpha", "Beta", "Charlie", "Delta", "Echo"]));
// Output: Invalid input

console.log(fill(["Alpha", "Beta", "Charlie", "Delta"], "Echo", 2, 4));
// [ 'Alpha', 'Beta', 'Echo', 'Echo' ]

console.log(fill(["Alpha", "Beta", "Charlie", "Delta"], "Foxtrot", 1, 3));
// [ 'Alpha', 'Foxtrot', 'Foxtrot', 'Delta' ]

console.log(fill(["Alpha", "Beta", "Charlie", "Delta"], "Juliett", 3, 20));
// [ 'Alpha', 'Beta', 'Charlie', 'Juliett' ]

console.log(fill(["Alpha", "Beta", "Charlie", "Delta"], "Golf", 0, 1));
// [ 'Golf', 'Beta', 'Charlie', 'Delta' ]

console.log(fill(["Alpha", "Beta", "Charlie", "Delta", "Echo"], "Hotel", 1));
// [ 'Alpha', 'Hotel', 'Hotel', 'Hotel', 'Hotel' ]

console.log(
  fill(["Alpha", "Beta", "Charlie", "Delta", "Echo", "Foxtrot"], "India")
);
// [ 'India', 'India', 'India', 'India', 'India', 'India' ]
```
