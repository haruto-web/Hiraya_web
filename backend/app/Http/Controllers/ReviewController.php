<?php

namespace App\Http\Controllers;

use App\Models\Review;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReviewController extends Controller
{
    public function index()
    {
        $reviews = Review::with('scent')->latest()->get();
        return response()->json($reviews);
    }

    public function store(Request $request)
    {
        try {
            $data = [
                'name' => $request->input('author') ?: 'Anonymous',
                'rating' => $request->rating,
                'scent_id' => $request->scent_id,
            ];
            
            // Try to determine the correct column name
            $columns = DB::getSchemaBuilder()->getColumnListing('reviews');
            
            if (in_array('review', $columns)) {
                $data['review'] = $request->comment;
            } elseif (in_array('comment', $columns)) {
                $data['comment'] = $request->comment;
            } elseif (in_array('text', $columns)) {
                $data['text'] = $request->comment;
            } else {
                $data['review'] = $request->comment; // fallback
            }
            
            $review = Review::create($data);
            $review->load('scent');
            
            return response()->json($review, 201);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }
}
