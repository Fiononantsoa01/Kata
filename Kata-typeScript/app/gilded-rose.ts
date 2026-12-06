export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}
const AGED_BRIE = 'Aged Brie';
const BACKSTAGE = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      switch (item.name) {
        case AGED_BRIE:
          if (item.quality < 50) {
            item.quality += 1;
          }
          item.sellIn -= 1;
          if (item.sellIn < 0 && item.quality < 50) {
            item.quality += 1;
          }
          break;
        case BACKSTAGE:
          if (item.quality < 50) {
            item.quality += 1;
            if (item.sellIn < 11 && item.quality < 50) {
              item.quality += 1;
            }
            if (item.sellIn < 6 && item.quality < 50) {
              item.quality += 1;
            }
          }
          item.sellIn -= 1;
          if (item.sellIn < 0) {
            item.quality = 0;
          }
          break;
        case SULFURAS:
          break;
        default:
          if (item.quality > 0) {
            item.quality -= 1;
          }
          item.sellIn -= 1;
          if (item.sellIn < 0 && item.quality > 0) {
            item.quality -= 1;
          }

      }
    }
    return this.items;
  }
}
