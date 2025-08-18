import { useEffect, useState } from "react";

interface Product {
  product_name: string;
  product_brand: string;
  created_date: string;
  products_id: number;
  owners_id: number | null;
  owner_name: string | null;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/api/datas")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Products Table</h1>
      <table className="table-auto border-collapse border border-gray-400 w-full">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 px-4 py-2">Name</th>
            <th className="border border-gray-300 px-4 py-2">Brand</th>
            <th className="border border-gray-300 px-4 py-2">Created Date</th>
            <th className="border border-gray-300 px-4 py-2">Owner</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.products_id}>
              <td className="border border-gray-300 px-4 py-2">{p.product_name}</td>
              <td className="border border-gray-300 px-4 py-2">{p.product_brand}</td>
              <td className="border border-gray-300 px-4 py-2">{p.created_date}</td>
              <td className="border border-gray-300 px-4 py-2">{p.owner_name || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}