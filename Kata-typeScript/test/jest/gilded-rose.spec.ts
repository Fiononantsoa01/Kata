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
