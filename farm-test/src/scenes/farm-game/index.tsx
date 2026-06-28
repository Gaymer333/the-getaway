import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import styled from 'styled-components';
import levels, { ILevel } from './levels';
import { TileProps, TileType } from './types';
import { Tile } from './component/tile';
import { DrawTile } from './component/drawTile';

const GameArea = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const PlayerArea = styled.div`
  margin-top: 33px;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
`;


interface PlacedTileProps extends TileProps {
  x: number;
  y: number;
}

const rotePrefab: TileProps = {
  type: TileType.Path,
  walkable: true,
};

const fieldPrefab: TileProps = {
  type: TileType.Field,
  walkable: false,
};

const emptyPrefab: TileProps = {
  type: TileType.Empty,
  walkable: false,
};

function getPrefab(type: string) {
  let prefab: TileProps;
  switch (type) {
    case 'path':
      prefab = rotePrefab;
      break;
    case 'field':
      prefab = fieldPrefab;
      break;
    default:
      prefab = emptyPrefab;
  }
  return { ...prefab };
}

const TileP = styled.p`
  margin: 0;
`;

const PointsWrapper = styled.div`
  position: absolute;
  right: 20px;
  top: 20px;
`

const DrawTileWrapper = styled.div`
  position: absolute;
  top: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

interface IFarmGameProps {
  level: ILevel
}

function FarmGame({level}: IFarmGameProps) {
  const levelMeta = level.meta
  
  const [playerPosition, setPlayerPosition] = useState({ x: levelMeta.start.x, y: levelMeta.start.y });
  const [forceUpdateInterval, setForceUpdateInterval] = useState(0);
  const [collectedWheat, setCollectedWheat] = useState(0);
  const [points, setPoints] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const board = useMemo<TileProps[][]>(
    () => level.tiles.map(row => row.map(getPrefab)),
    [level.tiles]
  );


  useEffect(() => {
    if (playerPosition.x !== levelMeta?.shop.x || playerPosition.y !== levelMeta?.shop.y || collectedWheat === 0) return;
    setPoints(prev => prev + (collectedWheat * 10));
    setCollectedWheat(0);
  }, [collectedWheat, levelMeta?.shop.x, levelMeta?.shop.y, playerPosition.x, playerPosition.y, points]);

  const onKeyClicked = useCallback((event: KeyboardEvent) => {
    if (!board) return;
    const newCoordinates = { x: playerPosition.x, y: playerPosition.y };
    if (event.key === 'ArrowUp' || event.key === 'w') {
      if (playerPosition.y === 0) return;
      newCoordinates.y = playerPosition.y - 1;
    }
    if (event.key === 'ArrowDown' || event.key === 's') {
      if (playerPosition.y === board.length - 1) return;
      newCoordinates.y = playerPosition.y + 1;
    }
    if (event.key === 'ArrowLeft' || event.key === 'a') {
      if (playerPosition.x === 0) return;
      newCoordinates.x = playerPosition.x - 1;
    }
    if (event.key === 'ArrowRight' || event.key === 'd') {
      if (playerPosition.x === board[0].length - 1) return;
      newCoordinates.x = playerPosition.x + 1;
    }
    if (board[newCoordinates.y][newCoordinates.x].type === TileType.Field) {
      if (board[newCoordinates.y][newCoordinates.x].fieldProgress === 3) {
        board[newCoordinates.y][newCoordinates.x].fieldProgress = 0;
        setForceUpdateInterval(forceUpdateInterval + 1);
        setCollectedWheat(prev => prev + 1);
      }
    }
    if (board[newCoordinates.y][newCoordinates.x].walkable === true) {
      return setPlayerPosition(newCoordinates);
    }
  }, [board, forceUpdateInterval, playerPosition.x, playerPosition.y]);

  useEffect(() => {
    window.addEventListener('keydown', onKeyClicked);

    return () => {
      window.removeEventListener('keydown', onKeyClicked);
    };
  }, [onKeyClicked]);

  // run every 1 second
  useEffect(() => {
    const progressFields = () => {
      if (!board) return;
  
      for (let y = 0; y < board.length; y++) {
        for (let x = 0; x < board[0].length; x++) {
          if (board[y][x].type === TileType.Field) {
            if ((board[y][x].fieldProgress ?? 0) >= 3) continue
            // random chance to progress 1/10
            if (Math.random() < 0.1) {
              board[y][x].fieldProgress = (board[y][x].fieldProgress || 0) + 1;
            }
          }
        }
      }
      setForceUpdateInterval(prev => prev + 1);
    }

    intervalRef.current = setInterval(() => {
      progressFields();
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [board]);

  const getSecondLineForPath = useCallback((x: number, y: number) => {
    let secondLine = '';
    if (x === levelMeta?.start.x && y === levelMeta?.start.y) secondLine = '🏠';
    if (x === levelMeta?.shop.x && y === levelMeta?.shop.y) secondLine = '🛒';
    if (x === playerPosition.x && y === playerPosition.y) secondLine += '👨‍🌾';
    // secondLine += `(${x},${y})`;
    return secondLine;
  }, [levelMeta?.shop.x, levelMeta?.shop.y, levelMeta?.start.x, levelMeta?.start.y, playerPosition.x, playerPosition.y]);

  const getSecondLineForField = useCallback((x: number, y: number) => {
    if (!board) return '';
    const tile = board[y][x];
    if (tile.fieldProgress === 1) return '🌰';
    if (tile.fieldProgress === 2) return '🌱'
    if (tile.fieldProgress === 3) return '🌾';
    return '';
  }, [board]);

  const getSecondLine = useCallback((x: number, y: number) => {
    if (!board) return '';
    const tile = board[y][x];
    if (tile.type === TileType.Path) return getSecondLineForPath(x, y);
    if (tile.type === TileType.Field) return getSecondLineForField(x, y);
    return '';
  }, [board, getSecondLineForField, getSecondLineForPath]);

  const RenderTile = useCallback((props: PlacedTileProps) => {
    const secondLine = getSecondLine(props.x, props.y);

    return <Tile {...props} >
      <TileP>{props.type}</TileP>
      {secondLine && <TileP>{secondLine}</TileP>}
    </Tile>;
  }, [getSecondLine]);

  const RenderGameBoard = useCallback(() => {
    if (!board) return null;
    return <>{
      board.map((row, y) => {
        return <div key={y} style={{ display: 'flex' }}>
          {row.map((tile, x) => {
            return <RenderTile key={`${x}${y}`} x={x} y={y} {...tile} />;
          })}
        </div>;
      })}
    </>
  }, [board, RenderTile]);

  const RenderTileBoard = useCallback(() => {
    if (!board) return null;

    const newYArray = Array.from({ length: board.length + 1 }, (_, i) => i);

    return <>{
      newYArray.map((_, y) => {
        const newXArray = Array.from({ length: board[0].length + 1 }, (_, i) => i);
        return <div key={y} style={{ display: 'flex' }}>
          {newXArray.map((_, x) => {
            return <DrawTile
              key={`${x}${y}`}
              x={x}
              y={y}
              level={level}
            />;
          })}
        </div>;
      })}
    </>
  }, [board, level]);

  return (
    <div>
      <h1>Farm Game</h1>
      <GameArea>
        <PlayerArea>
          <RenderGameBoard />
        </PlayerArea>
        <DrawTileWrapper>
          <RenderTileBoard />
        </DrawTileWrapper>
      </GameArea>
      <PointsWrapper>
        <p>{collectedWheat} wheat collected</p>
        <p>{points} points</p>
      </PointsWrapper>
    </div>
  );
}

interface IFarmGamePreLoadedProps {
  levelNumber: number;
}

function FarmGamePreLoaded({levelNumber}: IFarmGamePreLoadedProps) {
  const level = levels[levelNumber];
  if (!level) return <div>Level not found</div>;
  return <FarmGame level={level} />;
}

export default FarmGamePreLoaded;