var json2table = require('./json_to_table')

var data= [
  { country: 'China',         population: 1379510000 },
  { country: 'India',         population: 1330780000 },
  { country: 'United States', population:  324788000 },
  { country: 'Indonesia',     population:  260581000 },
  { country: 'Brazil',        population:  206855000 },
];

var ins = [{"id":"i-0677bb14714b7edc6","type":"t2.micro"},{"id":"i-060b2160f495064d7","type":"t2.nano"}]

console.log(json2table(ins, 'table'));
console.log(json2table(data, 'table'));