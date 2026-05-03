<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Message extends Model
{
    protected $fillable = [
        'token',
        'sender_name',
        'recipient_name',
        'message'
    ];
}
