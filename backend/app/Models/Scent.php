<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Scent extends Model
{
    protected $fillable = [
        'name',
        'category',
        'tagline',
        'mood',
        'description',
        'top_notes',
        'heart_notes',
        'base_notes',
        'feeling'
    ];

    public function reviews()
    {
        return $this->hasMany(Review::class);
    }

    public function posts()
    {
        return $this->hasMany(Post::class);
    }
}
