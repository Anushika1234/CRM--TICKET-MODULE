<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Activity extends Model
{
    protected $fillable = [
    'user_id',
    'ticket_id',
    'action',
];

public function user()
{
    return $this->belongsTo(User::class);
}

public function ticket()
{
    return $this->belongsTo(Ticket::class);
}
    use HasFactory;
}
