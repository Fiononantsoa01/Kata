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
                        $this->updateNormal($item);
                }
            }
        }
    }
}
