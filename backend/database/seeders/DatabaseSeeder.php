<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'name' => 'Admin Operative',
            'email' => 'admin@cyberstock.com',
            'password' => Hash::make('password123'),
        ]);

        $categories = [
            ['name' => 'Cyber-Enhancements'],
            ['name' => 'Data-Cores'],
            ['name' => 'Bio-Fuel'],
            ['name' => 'Neural-Links'],
        ];

        foreach ($categories as $cat) {
            $category = Category::create($cat);
            
            Product::create([
                'name' => 'Proto-' . $category->name . ' unit',
                'price' => rand(100, 1000),
                'quantity' => rand(5, 50),
                'category_id' => $category->id,
            ]);
        }
    }
}
