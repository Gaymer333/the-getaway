import { ILevel } from "./levels";

export enum TileType {
  Path = 'path',
  Field = 'field',
  Empty = 'empty',
}

export interface TileProps {
  type: TileType;
  walkable: boolean;
  fieldProgress?: number;
}

export interface DrawTileProps {
  x: number;
  y: number;
  level: ILevel;
}