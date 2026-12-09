let seed = ["s", "n", "f", "m", "q", "p", "h", "d"];
const pass_start = 1000000000000001679;
const pass_length = 16;
const tot_seed_length = pass_start + pass_length;
let password = [];

extendSeed(seed);
// freaky function "Pepijn"
function extendSeed(seed) {
  for (let i = 1; i < tot_seed_length; i++) {
    const extend_amount = i;
    let seed_queue = [];
    // console.log("extend B: " + extend_amount);
    for (let j = 0; j < extend_amount; j++) {
      //   console.log("extend: " + extend_amount);
      //   console.log("j: " + j);
      //   console.log("test" + seed[i - 1 + j]);
      seed_queue.unshift(seed[i - 1 + j]);
      //   console.log("seed qeue: " + seed_queue);
    }
    seed.push(...seed_queue);
    console.log("run");
    // console.log("seed: " + seed);
    if (seed.length > tot_seed_length) {
      //   console.log("password is long enough.");
      findPassword(seed, pass_length);
      break;
    }
  }
}
function findPassword(seed, length) {
  //   console.log("finding password");
  for (let i = 0; i < length; i++) {
    password.push(seed[pass_start - 1 + i]);
    // console.log(seed[pass_start - 1 + i]);
  }
  console.log(password.join(""));
}
