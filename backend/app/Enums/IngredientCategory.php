<?php

namespace App\Enums;

enum IngredientCategory: string
{
    case Dough = 'dough';
    case Shape = 'shape';
    case Sauce = 'sauce';
    case Topping = 'topping';
}
