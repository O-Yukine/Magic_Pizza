<?php

namespace App\Services;

use App\Models\Ingredient;

class PizzaNameGenerator
{
    public static function generate(Ingredient $dough, Ingredient $shape, Ingredient $sauce): string
    {
        return "{$shape->name_fragment}{$dough->name_fragment}{$sauce->name_fragment}ピザ";
    }
}
