export interface IMeta {
  name: string;
  description: string;
  start: {x: number, y: number};
  shop: {x: number, y: number};
}

export interface ILevel {
  meta: IMeta;
  tiles: string[][];
}

const levels: {[id: number]: ILevel} = {
  1: require('./level1.json'),
};

export default levels;