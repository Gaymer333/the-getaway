import styled from "styled-components";
import { DrawTileProps } from "../types";
import pathGrass from '../../../assets/background/grid/path-grass.png';


const DrawTileEl = styled.div<DrawTileProps>`
  width: 64px;
  height: 64px;
  background-color: #f0f0f0;
  background-image: url(${pathGrass});
`;

export const DrawTile = (props: DrawTileProps) => {
  const { x, y, level } = props;

  const upRight = level.tiles[y]?.[x + 1];
  const downRight = level.tiles[y + 1]?.[x + 1];
  const downLeft = level.tiles[y + 1]?.[x];
  const upLeft = level.tiles[y]?.[x];

  console.log('level', level);
  console.log('level x, y', `${x} ${y}`, upRight, downRight, downLeft, upLeft);

  return (
    <DrawTileEl {...props} >
      x: {x}, y: {y}
    </DrawTileEl>
  );
};