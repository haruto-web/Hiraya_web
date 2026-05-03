<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Review extends Model
{
    protected $fillable = ['name', 'rating', 'review', 'comment', 'text', 'scent_id'];

    protected $appends = ['review_text'];

    public function scent()
    {
        return $this->belongsTo(Scent::class);
    }

    // Accessor to handle different column names
    public function getReviewTextAttribute()
    {
        return $this->review ?? $this->comment ?? $this->text ?? '';
    }

    // Override toArray to ensure 'review' is always present
    public function toArray()
    {
        $array = parent::toArray();
        $array['review'] = $this->review_text;
        return $array;
    }
}
