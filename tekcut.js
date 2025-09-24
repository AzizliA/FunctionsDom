function tekVeCut(...numbers) {
  let tekler = numbers.filter(num => num % 2 !== 0);
  let cutler = numbers.filter(num => num % 2 === 0);

  console.log("Tək ədədlər:", tekler);
  console.log("Cüt ədədlər:", cutler);
}

tekVeCut(14, 20, 35, 40, 57, 60, 100);
