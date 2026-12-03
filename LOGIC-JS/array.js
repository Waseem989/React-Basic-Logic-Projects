const products = [
  { id: 1, name: "Laptop", price: 50000, stock: 5 },
  { id: 2, name: "Mobile", price: 30000, stock: 0 },
  { id: 3, name: "Mouse", price: 1000, stock: 10 },
  { id: 4, name: "Keyboard", price: 2000, stock: 3 }
];
/*
Check whether every product has a price greater than zero using every().

Check whether at least one product is out of stock using some().

Get all available products using filter().
Create an array containing only product names using map().

*/
products.every((item)=> item.price>0);
products.some((item)=>item.stock===0);
products.filter((item)=>item.stock>0);
products.filter((item)=>item.stock>0).map((item)=>item.name);