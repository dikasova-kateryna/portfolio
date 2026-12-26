import './Mockups.css'

/** Three phones with screens of an app. Decorative: the text next to them describes the project. */
export function PhonesMockup(props: { left: string; right: string; main: string }) {
  return (
    <div className="phones">
      <div>
        {(['left', 'right', 'main'] as const).map((place) => (
          <div className={`phone phone-${place}`} key={place}>
            <img src={props[place]} alt="" loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  )
}

/** A laptop with two loose screens in front of it. Decorative. */
export function LaptopMockup(props: { screen: string; left: string; right: string }) {
  return (
    <div className="laptop">
      <div>
        <div className="laptop-lid">
          <img src={props.screen} alt="" loading="lazy" />
        </div>
        <div className="laptop-base" />
        <img className="laptop-shot laptop-shot-left" src={props.left} alt="" loading="lazy" />
        <img className="laptop-shot laptop-shot-right" src={props.right} alt="" loading="lazy" />
      </div>
    </div>
  )
}
