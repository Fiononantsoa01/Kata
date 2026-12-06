import { Item, GildedRose } from '../app/gilded-rose';

console.log("OMGHAI!")

const items = [
  // ===== OBJET NORMAL =====
  new Item("Normal loin", 50, 30),          // péremption très lointaine
  new Item("Normal J-1", 1, 30),            // veille de la péremption
  new Item("Normal J", 0, 30),              // jour J
  new Item("Normal dépassé 2j", -2, 30),    // dépassé de 2 jours
  new Item("Normal dépassé 10j", -10, 30),  // dépassé de plusieurs jours
  new Item("Normal qualité 0", 5, 0),       // plancher : ne descend pas sous 0
  new Item("Normal périmé qualité 1", 0, 1),// périmé avec qualité 1 : doit s'arrêter à 0, pas -1

  // ===== AGED BRIE =====
  new Item("Aged Brie", 50, 10),            // péremption très lointaine
  new Item("Aged Brie", 1, 10),             // J-1
  new Item("Aged Brie", 0, 10),             // jour J
  new Item("Aged Brie", -2, 10),            // dépassé de 2 jours
  new Item("Aged Brie", -10, 10),           // dépassé de plusieurs jours
  new Item("Aged Brie", 5, 50),             // plafond : ne dépasse pas 50
  new Item("Aged Brie", 0, 49),             // périmé à 49 : +2 doit s'arrêter à 50

  // ===== BACKSTAGE PASSES =====
  new Item("Backstage passes to a TAFKAL80ETC concert", 50, 20), // très lointain : +1
  new Item("Backstage passes to a TAFKAL80ETC concert", 11, 20), // juste avant le palier 10 : +1
  new Item("Backstage passes to a TAFKAL80ETC concert", 10, 20), // palier 10 : +2
  new Item("Backstage passes to a TAFKAL80ETC concert", 6, 20),  // juste avant le palier 5 : +2
  new Item("Backstage passes to a TAFKAL80ETC concert", 5, 20),  // palier 5 : +3
  new Item("Backstage passes to a TAFKAL80ETC concert", 1, 20),  // J-1 : +3
  new Item("Backstage passes to a TAFKAL80ETC concert", 0, 20),  // jour J : tombe à 0
  new Item("Backstage passes to a TAFKAL80ETC concert", -2, 20), // dépassé de 2 jours
  new Item("Backstage passes to a TAFKAL80ETC concert", -10, 20),// dépassé de plusieurs jours
  new Item("Backstage passes to a TAFKAL80ETC concert", 3, 48),  // plafond : +3 doit s'arrêter à 50

  // ===== SULFURAS =====
  new Item("Sulfuras, Hand of Ragnaros", 50, 80), // très lointain
  new Item("Sulfuras, Hand of Ragnaros", 1, 80),  // J-1
  new Item("Sulfuras, Hand of Ragnaros", -2, 80), // dépassé de 2 jours
  new Item("Sulfuras, Hand of Ragnaros", -10, 80), // dépassé de plusieurs jours
  // this conjured item does not work properly yet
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
