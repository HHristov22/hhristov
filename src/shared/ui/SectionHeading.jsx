import PropTypes from "prop-types";
export default function SectionHeading({ children }) {
  return <><h2 className="section-title">{children}</h2><div className="title-underline" /></>;
}
SectionHeading.propTypes = { children: PropTypes.node.isRequired };
