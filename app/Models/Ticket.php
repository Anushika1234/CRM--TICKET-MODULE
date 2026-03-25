<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use App\Models\User;

class Ticket extends Model
{
    use SoftDeletes;


    protected $fillable = [
        'title',
        'description',
        'status',
        'user_id',
        'priority',
        'created_by',
        'assigned_to'
        
    ];

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function assignee()
    {
        return $this->belongsTo(User::class, 'assigned_to');
    }

     public function user()
{
    return $this->belongsTo(User::class, 'created_by');
}
public function activities()
{
    return $this->hasMany(Activity::class);
}
    public function comments()
{
    return $this->hasMany(TicketComment::class);
}
}
