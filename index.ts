function getFizzBuzz(num: number): string {
  if (num % 3 === 0 && num % 5 === 0) {
    return `${num} fizzbuzz`;
  } else if (num % 3 === 0) {
    return `${num} fizz`;
  } else if (num % 5 === 0) {
    return `${num} buzz`;
  } else {
    return `${num}`;
  }
}

for (let i = 1; i <= 100; i++) {
  console.log(getFizzBuzz(i));
}