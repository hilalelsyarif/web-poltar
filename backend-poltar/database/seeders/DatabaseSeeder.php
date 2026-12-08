<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Akun Admin Utama
        User::firstOrCreate(
            ['email' => 'admin@poltar.com'],
            [
                'name'     => 'Admin Utama Poltar',
                'password' => Hash::make('adminlalih'),
                'role'     => 'admin'
            ]
        );

        // 2. Data Struktur Organisasi Akt 22 (Permanen)
        $akt22Items = [
            ['name' => 'Rasya Walisyani', 'position' => 'Wadanpol 1'],
            ['name' => 'M. Bagas Alghifari', 'position' => 'Danpol'],
            ['name' => 'Nurul Hafidz', 'position' => 'Wadanpol 2'],
            ['name' => 'Hilal El Syarif', 'position' => 'Ketua PKT'],
            ['name' => 'Arifianto Ilham', 'position' => 'PKT'],
            ['name' => 'Ramadhan Jothi', 'position' => 'PKT'],
            ['name' => 'Abqary Muhammad', 'position' => 'PKT'],
            ['name' => 'Syafa Annafi', 'position' => 'Sekretaris'],
            ['name' => 'Keysha Adinda N', 'position' => 'Sekretaris'],
            ['name' => 'Aryabima Suyatna', 'position' => 'Bendahara'],
            ['name' => 'Djessica Putri', 'position' => 'Bendahara'],
            ['name' => 'Rendy Arifianto', 'position' => 'TIK'],
            ['name' => 'Jasmine Malika', 'position' => 'TIK'],
            ['name' => 'Jonathan Febrian', 'position' => 'Jasmani'],
            ['name' => 'Dimas Akbar', 'position' => 'Jasmani'],
            ['name' => 'Babyna Syasyabila', 'position' => 'Humas'],
            ['name' => 'Kayla Satira', 'position' => 'Humas'],
            ['name' => 'Masayu Queensha', 'position' => 'Anggota'],
        ];

        foreach ($akt22Items as $item) {
            \App\Models\Structure::updateOrCreate(
                ['name' => $item['name'], 'generation' => '22'],
                ['position' => $item['position']]
            );
        }
    }
}
