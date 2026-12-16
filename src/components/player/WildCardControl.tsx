import type { DisplayObject } from '../../state/useGame';
import { STARTING_LIVES, type TurnAction } from '../../engine/types';

function costFor(objects: DisplayObject[], livesPerObject: number): number {
  let cost = 0;
  for (const o of objects) {
    if (!o.alive) continue;
    // Lives can already exceed STARTING_LIVES from normal play — such objects get no further
    // boost (and cost nothing), never a negative contribution.
    cost += Math.max(o.lives, Math.min(o.lives + livesPerObject, STARTING_LIVES)) - o.lives;
  }
  return cost;
}

function WildCardSigil() {
  return (
    <svg viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="2.6" />
      <path d="M16 9 V3" />
      <path d="M16 23 V29" />
      <path d="M23 16 H29" />
      <path d="M9 16 H3" />
      <path d="M20.8 11.2 L25 7" />
      <path d="M11.2 20.8 L7 25" />
      <path d="M20.8 20.8 L25 25" />
      <path d="M11.2 11.2 L7 7" />
    </svg>
  );
}

interface TileProps {
  selected: boolean;
  disabled: boolean;
  onSelect: (action: TurnAction) => void;
}

/** The wild card's button, sized and shaped to sit among the deck's cards. */
export function WildCardTile({ selected, disabled, onSelect }: TileProps) {
  return (
    <button
      type="button"
      className={`card card--wild ${selected ? 'card--selected' : ''}`}
      disabled={disabled}
      aria-pressed={selected}
      aria-label="Wild card"
      title="Wild card — Gives every living object shared lives from the pool."
      onClick={() => onSelect({ type: 'wild-card', livesPerObject: 1 })}
    >
      <span className="card__sigil">
        <WildCardSigil />
      </span>
      <p className="card__name">Wild card</p>
      <span className="card__tag">Action</span>
    </button>
  );
}

interface ScrollerProps {
  pool: number;
  objects: DisplayObject[];
  value: number;
  disabled: boolean;
  onSelect: (action: TurnAction) => void;
}

/** The lives-per-object slider, shown beside the buttons while the wild card is selected. */
export function WildCardScroller({ pool, objects, value, disabled, onSelect }: ScrollerProps) {
  const cost = costFor(objects, value);
  // The pool doesn't gate the slider at all — a request that costs more than the pool holds is
  // allowed through, and simply empties it, ending the game (whoever has more objects wins).
  const overspend = cost > pool;

  return (
    <div className="wild-card__scroller">
      <input
        type="range"
        aria-label="Lives per object"
        min={1}
        max={STARTING_LIVES}
        step={1}
        value={value}
        disabled={disabled}
        onChange={(e) => onSelect({ type: 'wild-card', livesPerObject: Number(e.target.value) })}
      />
      <p className="wild-card__readout">
        +{value} {value === 1 ? 'life' : 'lives'} each — costs {cost} from the pool
      </p>
      {overspend && <p className="wild-card__hint">Costs more than the pool holds — this empties it and ends the game.</p>}
    </div>
  );
}
