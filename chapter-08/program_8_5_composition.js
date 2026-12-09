// composition.js: building behaviour from small parts
const canWalk = (o) => ({ walk: () => `${o.name} walks` });
const canSwim = (o) => ({ swim: () => `${o.name} swims` });
const canFly = (o) => ({ fly: () => `${o.name} flies` });
function makeDuck(name) {
  const self = { name };
  return Object.assign(self, canWalk(self), canSwim(self),
                       canFly(self));
}
function makeFish(name) {
  const self = { name };
  return Object.assign(self, canSwim(self));
}
const d = makeDuck("Donald"), f = makeFish("Nemo");
console.log(d.walk(), "|", d.swim(), "|", d.fly());
console.log(f.swim(), "| can fly?", "fly" in f);
