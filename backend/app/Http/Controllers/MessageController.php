<?php

namespace App\Http\Controllers;

use App\Models\Message;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class MessageController extends Controller
{
    public function store(Request $request)
    {
        $token = Str::random(32);
        
        $message = Message::create([
            'token' => $token,
            'sender_name' => $request->sender ?? 'Anonymous',
            'recipient_name' => $request->occasion ?? '',
            'message' => $request->message,
        ]);

        return response()->json(['token' => $token], 201);
    }

    public function show($token)
    {
        $message = Message::where('token', $token)->firstOrFail();
        return response()->json($message);
    }

    public function index()
    {
        $messages = Message::latest()->get();
        return response()->json($messages);
    }

    public function destroy($id)
    {
        Message::findOrFail($id)->delete();
        return response()->json(null, 204);
    }
}
