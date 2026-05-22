import { useState } from "react";

export function meta() {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  let desserts = [
    {
      imageSrc: "/images/image-waffle-mobile.jpg",
      title: "Waffle with Berries",
      category: "Waffle",
      price: 6.5,
      id: 1,
    },
    {
      imageSrc: "/images/image-creme-brulee-mobile.jpg",
      title: "Vanilla Bean Creme Brulee",
      category: "Creme Brulee",
      price: 7.0,
      id: 2,
    },
    {
      imageSrc: "/images/image-macaron-mobile.jpg",
      title: "Macaron mix of five",
      category: "Macaron",
      price: 8.0,
      id: 3,
    },
    {
      imageSrc: "/images/image-tiramisu-mobile.jpg",
      title: "Classic Tiramisu",
      category: "Tiramisu",
      price: 5.5,
      id: 4,
    },
    {
      imageSrc: "/images/image-balaklava-mobile.jpg",
      title: "Pistachio Balaklava",
      category: "Balaklava",
      price: 4.0,
      id: 5,
    },
    {
      imageSrc: "/images/image-meringue-mobile.jpg",
      title: "Lemon Meringue Pie",
      category: "Pie",
      price: 5.0,
      id: 6,
    },
    {
      imageSrc: "/images/image-cake-mobile.jpg",
      title: "Red Velvet Cake",
      category: "Cake",
      price: 5.0,
      id: 7,
    },
    {
      imageSrc: "/images/image-brownie-mobile.jpg",
      title: "Salted Caramel Brownie",
      category: "Brownie",
      price: 5.5,
      id: 8,
    },
    {
      imageSrc: "/images/image-panna-cotta-mobile.jpg",
      title: "Vanilla Panna Cotta",
      category: "Panna Cotta",
      price: 6.5,
      id: 9,
    },
  ];
  return (
    <main className="px-6 mt-12">
      <h1 className="font bold text-4xl">Desserts</h1>

      <div className="grid gap-6 lg:grid-cols-3 mt-8">
        {desserts.map((dessert) => (
          <Dessert key={dessert.id} dessert={dessert} />
        ))}
      </div>
    </main>
  );
}

function Dessert({ dessert }) {
  let [isAddedToCart, setIsAddedToCart] = useState(false);
  return (
    <div>
      <div className="relative">
        <img
          src={dessert.imageSrc}
          alt={`Image of ${dessert.title}`}
          className="w-full rounded-lg"
        />
        {isAddedToCart ? (
          <button className="bg-orange-500 text-gray-300 flex justify-between items-center gap-2 px-4 py-2 rounded-2xl capitalize absolute -bottom-5 left-1/2 -translate-x-1/2">
            <img src="/images/icon-decrement-quantity.svg" alt="" />
            <span>1</span>
            <img src="/images/icon-increment-quantity.svg" alt="" />
          </button>
        ) : (
          <button
            className="bg-white text-gray-800 flex items-center gap-2 px-4 py-2 rounded-2xl capitalize absolute -bottom-5 left-1/2 -translate-x-1/2 active:scale-[.97] transition ease-in-out duration-300"
            onClick={() => setIsAddedToCart(true)}
          >
            <img src="/images/icon-add-to-cart.svg" alt="" />
            Add to cart
          </button>
        )}
      </div>

      <div className="flex flex-col gap-2 mt-8">
        <h2 className="order-1 font-semibold">{dessert.title}</h2>
        <p className="text-gray-400">{dessert.category}</p>
      </div>

      <p className="text-orange-500 mt-2">${dessert.price}</p>
    </div>
  );
}
