<?php

declare(strict_types=1);

namespace Tests;

use GildedRose\GildedRose;
use GildedRose\Item;
use PHPUnit\Framework\TestCase;

class GildedRoseTest extends TestCase
{
    private function update(string $name, int $sellIn, int $quality): Item
    {
        $item = new Item($name, $sellIn, $quality);
        (new GildedRose([$item]))->updateQuality();

        return $item;
    }

    public function testName(): void
    {
        $this->assertSame('foo', $this->update('foo', 0, 0)->name);
    }

    public function testObjectIncreaseOneQuality(): void
    {
        $item = $this->update('foo', 5, 10);
        $this->assertSame(4, $item->sellIn);
        $this->assertSame(9, $item->quality);
    }

    public function testObjectIncreaseTwoAfterPeruptionDate(): void
    {
        $this->assertSame(8, $this->update('foo', 0, 10)->quality);
    }

    public function testQualityNotLessThanZero(): void
    {
        $this->assertSame(0, $this->update('foo', 5, 0)->quality);
    }
    public function testConjuredLosesTwoQualityBeforeExpiry(): void
    {
        $item = $this->update('Conjured Mana Cake', 5, 10);
        $this->assertSame(4, $item->sellIn);
        $this->assertSame(8, $item->quality);
    }

    public function testConjuredLosesFourQualityOnExpiryDay(): void
    {
        $this->assertSame(6, $this->update('Conjured Mana Cake', 0, 10)->quality);
    }

    public function testConjuredLosesFourQualityAfterExpiry(): void
    {
        $this->assertSame(6, $this->update('Conjured Mana Cake', -3, 10)->quality);
    }

    public function testConjuredQualityNeverGoesBelowZero(): void
    {
        $this->assertSame(0, $this->update('Conjured Mana Cake', 5, 1)->quality);
        $this->assertSame(0, $this->update('Conjured Mana Cake', 0, 3)->quality);
    }

    public function testConjuredIsRecognizedByTheStartOfItsName(): void
    {
        $this->assertSame(8, $this->update('Conjured Dark Blade', 5, 10)->quality);
    }
}