import Team from '../Team';

const character1 = {name: 'MageJS', level: 100};
const character2 = {name: 'JSorcery', level: 777};
const character3 = {name: 'JS-ninja', level: 1};

let team;

beforeEach(() => {
  team = new Team;
});

test('adding a character to the team', () => {
  team.add(character1);
  expect(team.toArray()).toEqual([character1]);
});

test('returns an error when adding a duplicate character', () => {
  team.add(character1);
  expect(() => team.add(character1)).toThrow('Персонаж уже существует в команде');
});

test('adding an arbitrary number of characters to a team', () => {
  team.addAll(character1, character2, character3);
  expect(team.toArray()).toEqual([character1, character2, character3]);
});

test('there should be no duplication when adding multiple characters to a team', () => {
  team.addAll(character1, character2, character2, character3);
  expect(team.toArray()).toEqual([character1, character2, character3]);
});

test('The toArray method should convert a Set to an array', () => {
  team.add(character1);
  team.add(character2);
  team.add(character3);

  const array = team.toArray();
  expect(array).toEqual([character1, character2, character3]);
});
