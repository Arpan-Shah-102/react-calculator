import './Button.css';
const classes = ['special2', 'special', 'special', 'special2', '', '', '', 'special', '', '', '', 'special', '', '', '', 'special', 'special', '', 'special2', 'special'];

export function Button({ label, onClick, index }) {
  return (
    <>
      <button
        onClick={onClick}
        className={classes[index]}
      >
        {label}
      </button>
    </>
  );
}