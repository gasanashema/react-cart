import Product from "./components/Product"

function App() {
  const products = [
    { id: 1, name: 'Laptop', price: 1000 },
    { id: 2, name: 'Mobile', price: 500 },
    { id: 3, name: 'Tablet', price: 300 },
    { id: 4, name: 'Headphones', price: 200 },
    { id: 5, name: 'Keyboard', price: 150 },
    { id: 6, name: 'Mouse', price: 100 },
    { id: 7, name: 'Monitor', price: 800 },
    { id: 8, name: 'Printer', price: 600 },
    { id: 9, name: 'Scanner', price: 400 },
    { id: 10, name: 'Camera', price: 700 },
    { id: 11, name: 'Microphone', price: 300 },
    { id: 12, name: 'Speaker', price: 200 },
    { id: 13, name: 'Projector', price: 1500 }
  ]

  return (
    <>
      <div className="flex items-center justify-between p-4 bg-gray-200 ">
        <div className="w-1/2 flex items-center gap-4 flex-col">
          <h1 className="text-2xl font-bold">Product List</h1>
          <div className="flex flex-col gap-y-2">
            {products.map(({id,name,price}) => (
              
            <Product key={id} id={id} name={name} price={price}/>
            ))}
          </div>
        </div>
        <div className="w-1/2"></div>
      </div>

    </>
  )
}

export default App
