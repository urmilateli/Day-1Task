const rl = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter number: ", (n) => {
  n = parseInt(n);
  if (n < 2) console.log("Not Prime");
  else {
    let prime = true;
    for (let i = 2; i <= Math.sqrt(n); i++) {
      if (n % i === 0) prime = false;
    }
    console.log(prime ? "Prime" : "Not Prime");
  }
  rl.close();
});
