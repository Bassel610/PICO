import Notice from './Notice';

const SuccessAlert = ({ children, onClose }) => (
  <Notice severity="success" onClose={onClose}>{children}</Notice>
);

export default SuccessAlert;
