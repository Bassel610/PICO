import PrimaryButton from '@/atoms/PrimaryButton';
import ButtonSpinner from '@/atoms/ButtonSpinner';

const SubmitFormButton = ({ isLoading, idleLabel, busyLabel, ...rest }) => (
  <PrimaryButton type="submit" disabled={isLoading} {...rest}>
    {isLoading ? <ButtonSpinner label={busyLabel} /> : idleLabel}
  </PrimaryButton>
);

export default SubmitFormButton;
