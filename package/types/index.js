const squeeze = require("./squeeze");
const slider = require("./slider");
const spin = require("./spin");
const arrow = require("./arrow");
const arrowAlt = require("./arrow-alt");
const cross = require("./cross");
const stagger = require("./stagger");
const scissors = require("./scissors");
const turn = require("./turn");

const types = {
  squeeze,
  slider,
  spin,
  arrow,
  "arrow-alt": arrowAlt,
  cross,
  stagger,
  scissors,
  turn,
};

module.exports = types;
