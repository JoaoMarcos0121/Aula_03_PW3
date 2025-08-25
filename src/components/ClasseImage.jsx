import PropTypes from 'prop-types';

export default function ClasseImage({ src, alt }) {
  return (
    <div className="classe-image">
      <img src={src} alt={alt} loading="lazy" />
    </div>
  );
}

ClasseImage.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired
};
