import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';

const SelectField = ({ label, value, options, onChange, required, error }) => (
  <FormControl fullWidth required={required}>
    <InputLabel>{label}</InputLabel>
    <Select value={value} label={label} onChange={(e) => onChange(e.target.value)} error={error}>
      {options.map((opt) => (
        <MenuItem key={opt} value={opt}>{opt}</MenuItem>
      ))}
    </Select>
  </FormControl>
);

export default SelectField;
