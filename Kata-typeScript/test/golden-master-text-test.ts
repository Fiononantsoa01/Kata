import { Item, GildedRose } from '../app/gilded-rose';

console.log("OMGHAI!")

const items = [
  // Normal Object
  new Item("Normal loin", 50, 30),
  new Item("Normal J-1", 1, 30),
  new Item("Normal J", 0, 30),
  new Item("Normal dépassé 2j", -2, 30),
  new Item("Normal dépassé 10j", -10, 30),
  new Item("Normal qualité 0", 5, 0),
  new Item("Normal périmé qualité 1", 0, 1),

  // aged brie
  new Item("Aged Brie", 50, 10),
  new Item("Aged Brie", 1, 10),
  new Item("Aged Brie", 0, 10),
  new Item("Aged Brie", -2, 10),
  new Item("Aged Brie", -10, 10),
  new Item("Aged Brie", 5, 50),
  new Item("Aged Brie", 0, 49),

  // backstages passes
  new Item("Backstage passes to a TAFKAL80ETC concert", 50, 20),
  new Item("Backstage passes to a TAFKAL80ETC concert", 11, 20),
  new Item("Backstage passes to a TAFKAL80ETC concert", 10, 20),
  new Item("Backstage passes to a TAFKAL80ETC concert", 6, 20),
  new Item("Backstage passes to a TAFKAL80ETC concert", 5, 20),
  new Item("Backstage passes to a TAFKAL80ETC concert", 1, 20),
  new Item("Backstage passes to a TAFKAL80ETC concert", 0, 20),
  new Item("Backstage passes to a TAFKAL80ETC concert", -2, 20),
  new Item("Backstage passes to a TAFKAL80ETC concert", -10, 20),
  new Item("Backstage passes to a TAFKAL80ETC concert", 3, 48),

  // sulfuras
  new Item("Sulfuras, Hand of Ragnaros", 50, 80),
  new Item("Sulfuras, Hand of Ragnaros", 1, 80),
  new Item("Sulfuras, Hand of Ragnaros", -2, 80),
  new Item("Sulfuras, Hand of Ragnaros", -10, 80),
  new Item("Conjured Mana Cake", 3, 6)];


const gildedRose = new GildedRose(items);

let days: number = 2;
if (process.argv.length > 2) {
    days = +process.argv[2];
  }

for (let i = 0; i < days + 1; i++) {
  console.log("-------- day " + i + " --------");
  console.log("name, sellIn, quality");
  items.forEach(element => {
    console.log(element.name + ', ' + element.sellIn + ', ' + element.quality);

  });
  console.log();
  gildedRose.updateQuality();
}
