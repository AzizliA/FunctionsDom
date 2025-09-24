let arr = [14, 20, 35, 40, 57, 60, 100];

let bolunenler = arr.filter(num => num % 20 === 0);
let cem = bolunenler.reduce((a, b) => a + b, 0);

console.log("4-ə və 5-ə bölünənlər:", bolunenler);
console.log("Cəmi:", cem);