<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('categories', function (Blueprint $row) {
            $row->id();
            $row->string('name');
            $row->timestamps();
        });

        Schema::create('products', function (Blueprint $row) {
            $row->id();
            $row->string('name');
            $row->decimal('price', 10, 2);
            $row->integer('quantity');
            $row->foreignId('category_id')->constrained()->onDelete('cascade');
            $row->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('products');
        Schema::dropIfExists('categories');
    }
};
