import city from '../../assets/scene/city.webp';
import palmLeft from '../../assets/scene/palm-left.webp';
import palmRight from '../../assets/scene/palm-right.webp';
import sky from '../../assets/scene/sky.webp';

/**
 * The sunset bay behind the hero and the footer. Layers carry `data-layer`
 * so each section can move them at its own depth.
 */
export function Backdrop({ eager = false }: { eager?: boolean }) {
  const loading = eager ? 'eager' : 'lazy';

  return (
    <div className="backdrop" aria-hidden="true">
      <img
        data-layer="sky"
        className="scene-sky"
        src={sky}
        alt=""
        loading={loading}
      />
      <img
        data-layer="city"
        className="scene-city"
        src={city}
        alt=""
        loading={loading}
      />
      <div className="scene-water">
        <span />
        <span />
        <span />
      </div>
      <img
        data-layer="palm-left"
        className="scene-palm left"
        src={palmLeft}
        alt=""
        loading={loading}
      />
      <img
        data-layer="palm-right"
        className="scene-palm right"
        src={palmRight}
        alt=""
        loading={loading}
      />
    </div>
  );
}
