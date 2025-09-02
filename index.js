function fill(data, value, start, end) {
  // 1. Cek input valid
  if (data === undefined || value === undefined) {
    return "Invalid input";
  }
  if (start === undefined) {
    start = 0;
  }
  if (end === undefined) {
    end = data.length;
  }

  let i = start;
  while (i < data.length) {
    data[i] = value;
    i++;
  }
  return data;
}

//Test Case
console.log(fill()); //<-----------------kalau tidak ada nilai yang disimpan divariabel yaitu data dan
//Invalid input
console.log(fill(["Alpha", "Beta", "Charlie", "Delta", "Echo"])); //<-----------------value maka invalid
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

// module.exports = fill;
