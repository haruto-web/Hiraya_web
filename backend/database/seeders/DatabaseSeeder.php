<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Scent;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $scents = [
            ['name' => 'Tibok', 'category' => 'For Her', 'tagline' => 'The heartbeat before you say it.', 'mood' => 'Tender & Longing', 'description' => 'Tibok captures the quiet ache of unspoken feelings.', 'top_notes' => 'Rose', 'heart_notes' => 'Jasmine', 'base_notes' => 'Peony', 'feeling' => 'Wear it when you want to be remembered.'],
            ['name' => 'Hangin', 'category' => 'For Her', 'tagline' => 'Light as a breath, free as the wind.', 'mood' => 'Free & Ethereal', 'description' => 'Hangin is the feeling of standing at the edge of something new.', 'top_notes' => 'Citrus', 'heart_notes' => 'Green Tea', 'base_notes' => 'Bamboo', 'feeling' => 'Wear it when you need to feel free.'],
            ['name' => 'Alab', 'category' => 'For Him', 'tagline' => 'The fire that does not ask permission.', 'mood' => 'Intense & Passionate', 'description' => 'Alab is raw emotion — bold, dark, and magnetic.', 'top_notes' => 'Cinnamon', 'heart_notes' => 'Black Pepper', 'base_notes' => 'Amber', 'feeling' => 'Wear it when you want to leave a mark.'],
            ['name' => 'Ulan', 'category' => 'For Him', 'tagline' => 'Every raindrop is a memory.', 'mood' => 'Calm & Nostalgic', 'description' => 'Ulan is the smell of rain on warm earth.', 'top_notes' => 'Sandalwood', 'heart_notes' => 'Cedarwood', 'base_notes' => 'Vetiver', 'feeling' => 'Wear it when you want to feel grounded.'],
            ['name' => 'Pahinga', 'category' => 'Unisex', 'tagline' => 'Rest is not giving up. It is coming home.', 'mood' => 'Peaceful & Grounding', 'description' => 'Pahinga is the exhale after a long day.', 'top_notes' => 'Lavender', 'heart_notes' => 'Chamomile', 'base_notes' => 'Sage', 'feeling' => 'Wear it when you finally let yourself rest.'],
        ];

        foreach ($scents as $scent) {
            Scent::firstOrCreate(['name' => $scent['name']], $scent);
        }
    }
}

        foreach ($scents as $scent) {
            Scent::firstOrCreate(['name' => $scent['name']], $scent);
        }
    }
}
