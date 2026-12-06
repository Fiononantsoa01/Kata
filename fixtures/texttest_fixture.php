<?php

declare(strict_types=1);

require_once __DIR__ . '/../vendor/autoload.php';

use GildedRose\GildedRose;
use GildedRose\Item;

echo 'OMGHAI!' . PHP_EOL;

$items = [
    new Item('+5 Dexterity Vest', 10, 20),
    new Item('Aged Brie', 2, 0),
    new Item('Elixir of the Mongoose', 5, 7),
    new Item('Sulfuras, Hand of Ragnaros', 0, 80),
    new Item('Sulfuras, Hand of Ragnaros', -1, 80),
    new Item('Backstage passes to a TAFKAL80ETC concert', 15, 20),
    new Item('Backstage passes to a TAFKAL80ETC concert', 10, 49),
    new Item('Backstage passes to a TAFKAL80ETC concert', 5, 49),
    // ===== OBJET NORMAL =====
    new Item('Normal loin', 50, 30),
    new Item('Normal J-1', 1, 30),
    new Item('Normal J', 0, 30),
    new Item('Normal depasse 2j', -2, 30),
    new Item('Normal depasse 10j', -10, 30),
    new Item('Normal qualite 0', 5, 0),
    new Item('Normal perime qualite 1', 0, 1),

    // ===== AGED BRIE =====
    new Item('Aged Brie', 50, 10),
    new Item('Aged Brie', 1, 10),
    new Item('Aged Brie', 0, 10),
    new Item('Aged Brie', -2, 10),
    new Item('Aged Brie', -10, 10),
    new Item('Aged Brie', 5, 50),
    new Item('Aged Brie', 0, 49),

    // ===== BACKSTAGE PASSES =====
    new Item('Backstage passes to a TAFKAL80ETC concert', 50, 20),
    new Item('Backstage passes to a TAFKAL80ETC concert', 11, 20),
    new Item('Backstage passes to a TAFKAL80ETC concert', 10, 20),
    new Item('Backstage passes to a TAFKAL80ETC concert', 6, 20),
    new Item('Backstage passes to a TAFKAL80ETC concert', 5, 20),
    new Item('Backstage passes to a TAFKAL80ETC concert', 1, 20),
    new Item('Backstage passes to a TAFKAL80ETC concert', 0, 20),
    new Item('Backstage passes to a TAFKAL80ETC concert', -2, 20),
    new Item('Backstage passes to a TAFKAL80ETC concert', -10, 20),
    new Item('Backstage passes to a TAFKAL80ETC concert', 3, 48),

    // ===== SULFURAS =====
    new Item('Sulfuras, Hand of Ragnaros', 50, 80),
    new Item('Sulfuras, Hand of Ragnaros', 1, 80),
    new Item('Sulfuras, Hand of Ragnaros', -2, 80),
    new Item('Sulfuras, Hand of Ragnaros', -10, 80),
    // this conjured item does not work properly yet
    new Item('Conjured Mana Cake', 3, 6),
];

$app = new GildedRose($items);

$days = 2;
if ((is_countable($argv) ? count($argv) : 0) > 1) {
    $days = (int) $argv[1];
}

for ($i = 0; $i < $days; $i++) {
    echo "-------- day {$i} --------" . PHP_EOL;
    echo 'name, sellIn, quality' . PHP_EOL;
    foreach ($items as $item) {
        echo $item . PHP_EOL;
    }
    echo PHP_EOL;
    $app->updateQuality();
}
