export const GAME_WIDTH = 800;
export const GAME_HEIGHT = 600;

export const ICON_SIZE = 52;
export const CELL_W = 80;
export const CELL_H = 72;
export const COLS = 5;
export const ROWS = 4;
export const GRID_START_Y = 90;
export const GRID_MARGIN_X = 30;
export const ENEMY_DESCEND_STEP = 28;

export const PLAYER_SPEED = 320;
export const PLAYER_BULLET_SPEED = 520;
export const ENEMY_BULLET_SPEED = 220;
export const MAX_PLAYER_BULLETS = 2;
export const PLAYER_LIVES = 3;
export const INVINCIBILITY_MS = 2200;
export const TOTAL_WAVES = 3;

// Per wave index [0,1,2]
export const WAVE_BASE_SPEED = [55, 95, 150] as const;
export const WAVE_FIRE_INTERVAL = [3800, 2500, 1500] as const;

export const ENEMY_ICONS = [
  { name: 'Lakehouse',            points: 30 },
  { name: 'Warehouse',            points: 30 },
  { name: 'Eventhouse',           points: 30 },
  { name: 'OneLake',              points: 30 },
  { name: 'Copilot',              points: 30 },
  { name: 'KQL Database',         points: 20 },
  { name: 'SQL Database',         points: 20 },
  { name: 'Notebook',             points: 20 },
  { name: 'Pipeline',             points: 20 },
  { name: 'Eventstream',          points: 20 },
  { name: 'Real-Time Dashboard',  points: 20 },
  { name: 'Activator',            points: 20 },
  { name: 'Data Factory',         points: 20 },
  { name: 'Data Engineering',     points: 20 },
  { name: 'Data Science',         points: 20 },
  { name: 'Power BI',             points: 10 },
  { name: 'Semantic Model',       points: 10 },
  { name: 'Report',               points: 10 },
  { name: 'Dataflows Gen2',       points: 10 },
  { name: 'Spark Job Definition', points: 20 },
] as const;
