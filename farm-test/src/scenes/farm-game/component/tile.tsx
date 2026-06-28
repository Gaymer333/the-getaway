import styled from "styled-components";
import { TileProps } from "../types";

function getColor(type: string) {
  switch (type) {
    case 'path':
      return 'brown';
    case 'field':
      return 'green';
    case 'start':
      return 'blue';
    default:
      return 'black';
  }
}

export const Tile = styled.div<TileProps>`
  width: 64px;
  height: 64px;
`;