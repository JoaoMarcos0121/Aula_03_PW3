import PropTypes from 'prop-types';

export default function TagClasse({ cor, children }) {
  return <span className="tag-classe" style={{ backgroundColor: cor }}>{children}</span>;
}

TagClasse.propTypes = {
  cor: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired
};
