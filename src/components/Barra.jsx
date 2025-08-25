import PropTypes from 'prop-types';

export default function Barra({ vida, mana, velocidade }) {
  return (
    <div className="perf">
      <div className="perf-row">
        <span>Vida</span>
        <div className="bar"><span style={{ width: `${vida}%` }} /></div>
        <strong>{vida}</strong>
      </div>
      <div className="perf-row">
        <span>Mana</span>
        <div className="bar"><span style={{ width: `${mana}%` }} /></div>
        <strong>{mana}</strong>
      </div>
      <div className="perf-row">
        <span>Vel. Ataque</span>
        <div className="bar"><span style={{ width: `${velocidade}%` }} /></div>
        <strong>{velocidade}</strong>
      </div>
    </div>
  );
}

Barra.propTypes = {
  vida: PropTypes.number.isRequired,
  mana: PropTypes.number.isRequired,
  velocidade: PropTypes.number.isRequired
};
