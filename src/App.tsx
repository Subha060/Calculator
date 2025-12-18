import { useState, useRef, useEffect } from "react";

const App = () => {
  const lightTheme = {
    bg: "white",
    textColor: "black",
    modeImage: "./dark_mode.svg",
    inputbox: "slate-200",
    ac: {
      bg: "red-400",
      text: "black",
    },
    number: "",
    operators: {
      bg: "green-400",
      text: "black",
    },
    backspace: {
      bg: "yellow-400",
      img: "./backspace_Black.svg",
    },
    equal: {
      bg: "orange-400",
      text: "black",
    },
  };

  const darkTheme = {
    bg: "black",
    textColor: "white",
    modeImage: "./light_mode.svg",
    inputbox: "gray-900",
    ac: {
      bg: "",
      text: "red-400",
    },
    number: "",
    operators: {
      bg: "",
      text: "green-400",
    },
    backspace: {
      bg: "",
      img: "./backspace_Yellow.svg",
    },
    equal: {
      bg: "black",
      text: "orange-500",
    },
  };

  const numbers = [
    "(",
    ")",
    "/",
    "7",
    "8",
    "9",
    "*",
    "4",
    "5",
    "6",
    "+",
    "1",
    "2",
    "3",
    "-",
    ".",
    "0",
  ];

  const [isDark, setIsDark] = useState(false);
  const colors = isDark ? darkTheme : lightTheme;

  const [equation, setEquation] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.scrollLeft = inputRef.current.scrollWidth;
    }
  }, [equation]);

  const operators = "+-*/";
  const brackets = "()";

  function createEquation(n: string) {
    setEquation((prev) => {
      if (prev === "Error") return n;

      const lastChar = prev.slice(-1);
      const isOperator = operators.includes(n);
      const isBrackets = brackets.includes(n);
      const isLastOperator = operators.includes(lastChar);

      // ❌ block operator and brackets at start (except "-" and "(")
      if (
        (prev.length === 0 && isOperator && n !== "-") ||
        (prev.length === 0 && isBrackets && n !== "(")
      ) {
        return prev;
      }

      // ❌ block operator after operator
      if (isOperator && isLastOperator) {
        return prev;
      }

      if (
        (lastChar === "(" && n === ")") ||
        (lastChar === "(" && isOperator && n !== "-") ||
        (isLastOperator && n === ")")
      ) {
        return prev;
      }

      if (
        (lastChar === "." && n === ".") ||
        (lastChar === "." && n === "(") ||
        (lastChar === "." && n === ")") ||
        (lastChar === "." && isOperator)
      ) {
        return prev;
      }

      if (!isLastOperator && lastChar !== "." && n === "(") {
        return prev + "*" + n;
      }

      if (
        (lastChar === ")" && !isOperator) ||
        (lastChar === ")" && n === ".")
      ) {
        return prev + "*" + n;
      }

      return prev + n;
    });
  }

  return (
    <div
      className={`h-screen w-screen overflow-hidden flex flex-col justify-end items-center-safe gap-5 pb-10 bg-${colors.bg}`}
    >
      <div className="w-full px-5 flex justify-between items-center">
        <p className={`text-${colors.textColor} text-lg`}>
          Welcome to DevEarth
        </p>
        <img
          src={colors.modeImage}
          onClick={() => setIsDark(!isDark)}
          className="w-6 cursor-pointer"
        />
      </div>
      <input
        ref={inputRef}
        type="text"
        readOnly
        value={equation}
        placeholder="0"
        className={`w-full h-1/3 text-right px-5 text-8xl overflow-x-auto overflow-y-hidden whitespace-nowrap scrollbar-none ring-0 outline-0 border-0 bg-${colors.inputbox} text-${colors.textColor}`}
      />

      <div className="flex flex-wrap w-sm gap-2 justify-center items-center">
        <span
          className={`bg-${colors.ac.bg} w-20 h-20 flex items-center justify-center ring-red-400 ring text-${colors.ac.text} backdrop-blur-3xl text-3xl font-bold rounded-full`}
          onClick={() => setEquation("")}
        >
          AC
        </span>
        {numbers.map((i) => {
          const isSymbol = "+-*/().".includes(i);

          return (
            <span
              key={i}
              className={`w-20 h-20 grid place-content-center text-3xl rounded-full ring ${
                isSymbol
                  ? `text-${colors.operators.text} bg-${colors.operators.bg} ring-green-400 backdrop-blur-3xl`
                  : `bg-blue-300/70 text-${colors.textColor} ring-0 backdrop-blur-3xl`
              }`}
              onClick={() => createEquation(i.toString())}
            >
              {i}
            </span>
          );
        })}
        <span
          className={`w-20 h-20 flex items-center justify-center text-yellow-400 ring text-5xl rounded-full bg-${colors.backspace.bg}`}
          onClick={() => setEquation(equation.slice(0, -1))}
        >
          <img src={colors.backspace.img} alt="backspace" />
        </span>
        <span
          className={`w-20 h-20 flex items-center justify-center ring ring-orange-500 bg-${colors.equal.bg} text-${colors.equal.text} text-4xl font-semibold rounded-full`}
          //   onClick={() => setEquation(eval(equation))}
          onClick={() => {
            try {
              const result = Function(`"use strict"; return (${equation})`)();
              setEquation(String(result));
            } catch {
              setEquation("Error");
            }
          }}
        >
          {" "}
          ={" "}
        </span>
      </div>
    </div>
  );
};

export default App;
