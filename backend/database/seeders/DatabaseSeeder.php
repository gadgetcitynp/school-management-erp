<?php

namespace Database\Seeders;

use App\Models\School;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $email = env('SCHOOL_ADMIN_EMAIL');
        $password = env('SCHOOL_ADMIN_PASSWORD');
        $schoolName = env('SCHOOL_NAME');

        // Do not create a predictable default administrator.
        if (!$email || !$password || !$schoolName) {
            return;
        }

        $school = School::firstOrCreate(
            ['code' => env('SCHOOL_CODE', 'MAIN')],
            [
                'name' => $schoolName,
                'timezone' => 'Asia/Kathmandu',
                'email' => $email,
            ]
        );

        User::firstOrCreate(
            ['email' => $email],
            [
                'name' => env('SCHOOL_ADMIN_NAME', 'School Administrator'),
                'password' => Hash::make($password),
                'role' => 'school_admin',
                'school_id' => $school->id,
                'is_active' => true,
            ]
        );
    }
}
