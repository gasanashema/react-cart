import { ShoppingCart } from 'lucide-react'
import React from 'react'

const Product = ({id,name,price}) => {
return (
    <div className="flex items-start gap-2 p-2 rounded-lg shadow-lg bg-gradient-to-r from-blue-100 to-purple-100 border border-gray-200 w-full">
        <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-semibold text-gray-500 bg-white px-2 py-1 rounded">{id}</span>
            <span className="text-lg font-bold text-purple-700">{name}</span>
        </div>
        <span className="text-md font-medium text-blue-600">
            ${price}
        </span>
        <div className="flex">
            <button className='text-sm text-white bg-green-500 px-2 py-1 rounded hover:bg-green-400'><ShoppingCart/></button>
        </div>
    </div>
)
}

export default Product