import PropTypes from 'prop-types';
import ClasseImage from './ClasseImage';
import TagClasse from './TagClasse';
import Barra from './Barra';
import TabelaInfo from './TabelaInfo';

export default function ClasseCard({ classe }) {
  return (
    <article className="classe-card">
      <ClasseImage src={classe.imageUrl} alt={classe.nome} />
      <div className="classe-info">
        <header className="classe-header">
          <h3>{classe.nome}</h3>
          <TagClasse cor={classe.cor}>{classe.role}</TagClasse>
        </header>

        <Barra vida={classe.vida} mana={classe.mana} velocidade={classe.velocidade} />

        <TabelaInfo classe={classe} />
      </div>
    </article>
  );
}

ClasseCard.propTypes = {
  classe: PropTypes.object.isRequired
};
