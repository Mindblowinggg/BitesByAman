<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    // 1. Data lana (React ko bhejna) - GET
    public function index()
    {
        return Product::all();
    }

    // 2. Data save karna - POST
    public function store(Request $request)
    {
        $imagePath = null;

        // Agar request mein file aayi hai, toh usko 'public/products' mein save karo
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('products', 'public');
        }

        $product = Product::create([
            'name' => $request->name,
            'price' => $request->price,
            'image' => $imagePath // Image ka rasta DB mein save hoga
        ]);

        return response()->json($product);
    }

    // 3. Data delete karna - DELETE
    public function destroy($id)
    {
        $product = Product::find($id);

        if ($product) {
            $product->delete();
            return response()->json(['message' => 'Deleted successfully']);
        }

        return response()->json(['message' => 'Product not found'], 404);
    }

    // ==========================================
    // 👇 4. NAYA FUNCTION: Data update karna - PUT
    // ==========================================
    public function update(Request $request, $id)
    {
        // Pehle check karo ki kya wo product database mein hai?
        $product = Product::find($id);

        if ($product) {
            // Agar mil gaya, toh purane data ki jagah naya data daal do
            $product->update([
                'name' => $request->name,
                'price' => $request->price
            ]);

            // Naya update kiya hua product wapas React ko bhej do
            return response()->json($product);
        }

        // Agar nahi mila toh error bhej do
        return response()->json(['message' => 'Product not found'], 404);
    }
}
