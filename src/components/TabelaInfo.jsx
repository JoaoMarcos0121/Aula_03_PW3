import PropTypes from 'prop-types';
import Info from './Info';

export default function TabelaInfo({ classe }) {
  return (
    <table className="specs">
      <tbody>
        <Info label="Arma" value={classe.arma} />
        <Info label="Estilo" value={classe.estilo} />
        <Info label="Dificuldade" value={classe.dificuldade} />
        <Info label="Habilidade" value={classe.ultimate} />
        <Info label="Resumo" value={classe.historia} />
      </tbody>
    </table>
  );
}

TabelaInfo.propTypes = {
  classe: PropTypes.object.isRequired
};
