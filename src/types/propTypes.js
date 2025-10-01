import PropTypes from 'prop-types';

/**
 * Player PropType definition
 */
export const PlayerPropType = PropTypes.shape({
  id: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  nickname: PropTypes.string,
  position: PropTypes.string.isRequired,
  positionCode: PropTypes.string.isRequired,
  age: PropTypes.number.isRequired,
  avatar: PropTypes.string,
  status: PropTypes.oneOf(['capitán', 'dt', 'titular', 'suplente']),
  description: PropTypes.string,
  stats: PropTypes.object,
  funFact: PropTypes.string,
});

/**
 * Sponsor PropType definition
 */
export const SponsorPropType = PropTypes.shape({
  id: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  category: PropTypes.string.isRequired,
  description: PropTypes.string,
  logo: PropTypes.string,
  type: PropTypes.oneOf(['principal', 'colaborador', 'amigo']).isRequired,
  contact: PropTypes.string,
  benefits: PropTypes.string,
});

/**
 * News Article PropType definition
 */
export const NewsArticlePropType = PropTypes.shape({
  id: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  excerpt: PropTypes.string,
  date: PropTypes.string,
  dateDisplay: PropTypes.string,
  category: PropTypes.string,
  image: PropTypes.string,
  featured: PropTypes.bool,
});

/**
 * Navigation Item PropType definition
 */
export const NavItemPropType = PropTypes.shape({
  id: PropTypes.number.isRequired,
  label: PropTypes.string.isRequired,
  href: PropTypes.string.isRequired,
  isRoute: PropTypes.bool.isRequired,
});

/**
 * Donation Tier PropType definition
 */
export const DonationTierPropType = PropTypes.shape({
  id: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  amount: PropTypes.number.isRequired,
  icon: PropTypes.string,
  benefits: PropTypes.arrayOf(PropTypes.string),
  featured: PropTypes.bool,
});

/**
 * Common PropTypes
 */
export const ChildrenPropType = PropTypes.oneOfType([
  PropTypes.arrayOf(PropTypes.node),
  PropTypes.node,
]);

export const ClassNamePropType = PropTypes.string;

/**
 * Button Variant PropType
 */
export const ButtonVariantPropType = PropTypes.oneOf([
  'primary',
  'secondary',
  'gold',
  'outline',
  'ghost',
]);

/**
 * Button Size PropType
 */
export const ButtonSizePropType = PropTypes.oneOf(['sm', 'md', 'lg']);

/**
 * Badge Variant PropType
 */
export const BadgeVariantPropType = PropTypes.oneOf([
  'default',
  'captain',
  'coach',
  'starter',
  'substitute',
  'primary',
  'secondary',
  'success',
  'warning',
  'error',
]);
