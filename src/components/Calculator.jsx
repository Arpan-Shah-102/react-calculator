import { useState, useEffect, useCallback } from 'react';
import { playSound } from '../utils/sfx.js'
import { evaluate } from 'mathjs';
import { Button } from './Button.jsx';
import './Calculator.css';

export function Calculator() {
  const [calcSymbols, setCalcSymbols] = useState([]);
  const [isErrCalc, setIsErrCalc] = useState(false);
  const buttons = ['C','(',')','D','7','8','9','/','4','5','6','*','1','2','3','-','.','0','=','+'];

  const addSymbol = useCallback((symbol) => {
    const typedLength = calcSymbols.length;
    if (typedLength >= 16) {return;}
    if (isErrCalc) {
      setCalcSymbols([symbol]);
      setIsErrCalc(false);
      return;
    }

    const newSymbols = [...calcSymbols];
    newSymbols.push(symbol);
    setCalcSymbols(newSymbols);
  }, [calcSymbols, isErrCalc]);
  
  const removeSymbol = useCallback(() => {
    if (isErrCalc) {
      setCalcSymbols([]);
      setIsErrCalc(false);
      return;
    }

    const newSymbols = [...calcSymbols];
    newSymbols.pop();
    setCalcSymbols(newSymbols);
  }, [calcSymbols, isErrCalc]);

  const calculateResult = useCallback(() => {
    const expression = calcSymbols.join('');
    try {
      const result = evaluate(expression);
      if (result.toString().length > 16) {
        setCalcSymbols(['T','o','o',' ','l','o','n','g']);
        setIsErrCalc(true);
        alert(`Result is too long to display:\n${result}`);
        return;
      }
      setCalcSymbols([result]);
      if (result === Infinity || result === -Infinity) {
        setIsErrCalc(true);
      }
    } catch {
      setCalcSymbols(['E','r','r','o','r']);
      setIsErrCalc(true);
    }
  }, [calcSymbols]);

  useEffect(() => {
    function handleKeyDown(event) {
      const key = event.key;
      if (key === 'Enter' || key === '=') {
        calculateResult();
        playSound('calc');
      } else if (key === 'Backspace' || key === 'd' || key === 'D') {
        removeSymbol();
        setIsErrCalc(false);
        playSound('calc');
      } else if (key === 'Escape' || key === 'c' || key === 'C') {
        setCalcSymbols([]);
        setIsErrCalc(false);
        playSound('calc');
      } else if (/[0-9+\-*/().]/.test(key)) {
        addSymbol(key);
        playSound('clk');
      } else {
        return;
      }
      event.preventDefault();
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [calculateResult, removeSymbol, addSymbol]);

  return (
    <div className="calculator">
      <h2 className="calculator-display">{calcSymbols.join('')}</h2>
      <div className="calculator-buttons">
        {buttons.map((symbol, i) => (
          <Button
            key={i}
            index={i}
            label={symbol}
            onClick={() => {
              if (symbol === 'D') {
                removeSymbol();
                setIsErrCalc(false);
                playSound('calc');
              } else if (symbol === 'C') {
                setCalcSymbols([]);
                setIsErrCalc(false);
                playSound('calc');
              } else if (symbol === '=') {
                calculateResult();
                playSound('calc');
              } else {
                addSymbol(symbol);
                playSound('clk');
              }
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default Calculator