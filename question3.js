const cart = [
  { name: "Arsenal cap", price: 20, quantity: 2 },
  { name: "Arsenal Mug", price: 25, quantity: 1 },
  { name: "Arsenal Jersey", price: 5, quantity: 4 }
];

function calculateTotal(cart) {
  let total = 0;

  for (let item of cart) {

    
    if (
      typeof item.price !== "number" ||
      typeof item.quantity !== "number" ||
      item.price < 0 ||
      item.quantity < 0
    ) {
      console.log("Invalid item skipped:", item);
      continue;
    }

    total += item.price * item.quantity;
  }

  
  if (total > 100) {
    total *= 0.9;
  }

  
  return Number(total.toFixed(2));
}

console.log("Final Total:", calculateTotal(cart));
