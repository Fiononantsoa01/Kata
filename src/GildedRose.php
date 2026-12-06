<?php

declare(strict_types=1);

namespace GildedRose;

final class GildedRose
{
    private const AGED_BRIE = 'Aged Brie';
    private const BACKSTAGE = 'Backstage passes to a TAFKAL80ETC concert';
    private const SULFURAS = 'Sulfuras, Hand of Ragnaros';

    /**
     * @param Item[] $items
     */
    public function __construct(
        private array $items
    ) {
    }

    public function updateQuality(): void
    {
        foreach ($this->items as $item) {
            switch ($item->name) {
                case self::AGED_BRIE:
                    $this->updateAgedBrie($item);
                    break;
                case self::BACKSTAGE:
                    $this->updateBackstage($item);
                    break;
                case self::SULFURAS:
                    // Objet légendaire : sellIn et quality ne changent jamais
                    break;
                default:
                    if (str_starts_with($item->name, 'Conjured')) {
                        $this->updateConjured($item);
                    } else {
                        $this->updateNormal($item);
                    }
            }
        }
    }

    private function updateAgedBrie(Item $item): void
    {
        if ($item->quality < 50) {
            $item->quality += 1;
        }
        $item->sellIn -= 1;
        if ($item->sellIn < 0 && $item->quality < 50) {
            $item->quality += 1;
        }
    }

    private function updateBackstage(Item $item): void
    {
        if ($item->quality < 50) {
            $item->quality += 1;
            if ($item->sellIn < 11 && $item->quality < 50) {
                $item->quality += 1;
            }
            if ($item->sellIn < 6 && $item->quality < 50) {
                $item->quality += 1;
            }
        }
        $item->sellIn -= 1;
        if ($item->sellIn < 0) {
            $item->quality = 0;
        }
    }

    private function updateNormal(Item $item): void
    {
        if ($item->quality > 0) {
            $item->quality -= 1;
        }
        $item->sellIn -= 1;
        if ($item->sellIn < 0 && $item->quality > 0) {
            $item->quality -= 1;
        }
    }
    private function updateConjured(Item $item): void
    {
        $item->quality = max(0, $item->quality - 2);
        $item->sellIn -= 1;
        if ($item->sellIn < 0) {
            $item->quality = max(0, $item->quality - 2);
        }
    }
}