import { Item, GildedRose } from '@/gilded-rose';

const update = (name: string, sellIn: number, quality: number) =>
  new GildedRose([new Item(name, sellIn, quality)]).updateQuality()[0];

describe('Gilded Rose', () => {
  it('not chage the object name', () => {
    expect(update('foo', 0, 0).name).toBe('foo');
  });

  it('for normal object sellin and quality increase 1 everyday', () => {
    const item = update('foo', 5, 10);
    expect(item.sellIn).toBe(4);
    expect(item.quality).toBe(9);
  });

  it('after the endd of sellin quality increase 2', () => {
    expect(update('foo', 0, 10).quality).toBe(8);
  });

  it('quality can not be under than 0', () => {
    expect(update('foo', 5, 0).quality).toBe(0);
  });
});
describe('Conjured object', () => {
  it('sellin is more than 0 so quality increase 2 everyday', () => {
    const item = update('Conjured Mana Cake', 5, 10);
    expect(item.sellIn).toBe(4);
    expect(item.quality).toBe(8);
  });

  it('on 0 sellin quality increase 4', () => {
    expect(update('Conjured Mana Cake', 0, 10).quality).toBe(6);
  });

  it('increase o4 when sellin is under 0', () => {
    expect(update('Conjured Mana Cake', -3, 10).quality).toBe(6);
  });

  it('quality stay on 0', () => {
    expect(update('Conjured Mana Cake', 5, 1).quality).toBe(0);
    expect(update('Conjured Mana Cake', 0, 3).quality).toBe(0);
  });

  it('find conjured object by name', () => {
    expect(update('Conjured Dark Blade', 5, 10).quality).toBe(8);
  });
});
